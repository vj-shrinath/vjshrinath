import { NextRequest, NextResponse } from 'next/server';
import dns from 'node:dns/promises';
import net from 'node:net';
import type { AuditCheck, CoreVitalMetric, MetricStatus, VitalsAuditReport } from '@/lib/vitals-types';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_HTML_BYTES = 2 * 1024 * 1024;
const REQUEST_TIMEOUT_MS = 8000;

function isPrivateIpv4(ip: string): boolean {
  const parts = ip.split('.').map((p) => Number(p));
  if (parts.length !== 4 || parts.some((n) => Number.isNaN(n) || n < 0 || n > 255)) {
    return true;
  }
  const [a, b] = parts;
  if (a === 0 || a === 10 || a === 127) return true;
  if (a === 169 && b === 254) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 168) return true;
  if (a === 100 && b >= 64 && b <= 127) return true;
  if (a >= 224) return true; // Multicast & reserved
  return false;
}

function isPrivateIp(ip: string): boolean {
  const clean = ip.replace(/^\[|\]$/g, '').toLowerCase();
  if (net.isIPv4(clean)) {
    return isPrivateIpv4(clean);
  }
  if (net.isIPv6(clean)) {
    if (clean === '::1' || clean === '::') return true;
    if (clean.startsWith('::ffff:')) {
      const mapped = clean.slice('::ffff:'.length);
      if (net.isIPv4(mapped)) return isPrivateIpv4(mapped);
    }
    if (clean.startsWith('fc') || clean.startsWith('fd')) return true; // ULA fc00::/7
    if (clean.startsWith('fe8') || clean.startsWith('fe9') || clean.startsWith('fea') || clean.startsWith('feb')) {
      return true; // Link-local fe80::/10
    }
    return false;
  }
  return true;
}

async function validatePublicUrl(rawInput: string): Promise<URL> {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    throw new Error('Please enter a website URL.');
  }

  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  let parsed: URL;
  try {
    parsed = new URL(withProtocol);
  } catch {
    throw new Error('Please enter a valid website URL (e.g., https://example.com).');
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error('Only HTTP and HTTPS URLs are supported.');
  }

  const hostname = parsed.hostname.toLowerCase();
  if (
    !hostname ||
    hostname === 'localhost' ||
    hostname.endsWith('.localhost') ||
    hostname.endsWith('.local') ||
    hostname.endsWith('.internal') ||
    hostname.endsWith('.lan')
  ) {
    throw new Error('Local or internal hostnames cannot be analyzed.');
  }

  if (net.isIP(hostname.replace(/^\[|\]$/g, ''))) {
    if (isPrivateIp(hostname)) {
      throw new Error('Private or reserved IP addresses cannot be analyzed.');
    }
    return parsed;
  }

  try {
    const records = await dns.lookup(hostname, { all: true });
    if (!records.length || records.some((r) => isPrivateIp(r.address))) {
      throw new Error('Target resolves to a non-public network address.');
    }
  } catch (err) {
    if (err instanceof Error && err.message.includes('non-public')) {
      throw err;
    }
    throw new Error('Could not resolve domain name. Please check the URL and try again.');
  }

  return parsed;
}

async function fetchWithSafeRedirects(initialUrl: URL): Promise<{
  response: Response;
  finalUrl: string;
  ttfbMs: number;
}> {
  let currentUrl = initialUrl;
  const maxRedirects = 3;

  for (let hop = 0; hop <= maxRedirects; hop++) {
    const start = performance.now();
    const response = await fetch(currentUrl.toString(), {
      method: 'GET',
      redirect: 'manual',
      headers: {
        'User-Agent':
          'Mozilla/5.0 (compatible; WebVitalsAuditBot/1.0; +https://vjshrinath.pages.dev)',
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Encoding': 'gzip, deflate, br',
      },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      cache: 'no-store',
    });

    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get('location');
      if (!location) {
        return {
          response,
          finalUrl: currentUrl.toString(),
          ttfbMs: Math.round(performance.now() - start),
        };
      }
      const nextUrl = new URL(location, currentUrl);
      currentUrl = await validatePublicUrl(nextUrl.toString());
      continue;
    }

    const ttfbMs = Math.max(1, Math.round(performance.now() - start));
    return {
      response,
      finalUrl: currentUrl.toString(),
      ttfbMs,
    };
  }

  throw new Error('Too many redirects while fetching the target URL.');
}

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function getAttr(tag: string, attrName: string): string | null {
  const regex = new RegExp(
    `(?:^|\\s)${attrName}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`,
    'i'
  );
  const match = tag.match(regex);
  if (!match) return null;
  const val = match[1] ?? match[2] ?? match[3] ?? '';
  return decodeHtmlEntities(val);
}

function extractMetaContent(html: string, key: string, attr: 'name' | 'property' = 'name'): string | null {
  const metaTags = html.match(/<meta\b[^>]*>/gi) ?? [];
  for (const tag of metaTags) {
    const attrVal = getAttr(tag, attr);
    if (attrVal && attrVal.toLowerCase() === key.toLowerCase()) {
      return getAttr(tag, 'content');
    }
  }
  return null;
}

function extractCanonical(html: string): string | null {
  const linkTags = html.match(/<link\b[^>]*>/gi) ?? [];
  for (const tag of linkTags) {
    const rel = getAttr(tag, 'rel');
    if (rel && rel.toLowerCase().split(/\s+/).includes('canonical')) {
      return getAttr(tag, 'href');
    }
  }
  return null;
}

function parseJsonLdTypes(html: string): string[] {
  const schemas: string[] = [];
  const matches = html.matchAll(
    /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi
  );
  for (const match of matches) {
    try {
      const parsed = JSON.parse(match[1].trim());
      const items = Array.isArray(parsed) ? parsed : [parsed];
      for (const item of items) {
        if (item && typeof item === 'object' && '@type' in item) {
          const t = item['@type'];
          if (typeof t === 'string') schemas.push(t);
          else if (Array.isArray(t)) schemas.push(...t.filter((x) => typeof x === 'string'));
        }
      }
    } catch {
      // Ignore malformed JSON-LD blocks
    }
  }
  return Array.from(new Set(schemas));
}

function countBlockingHeadScripts(html: string): number {
  const headMatch = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i);
  if (!headMatch) return 0;
  const scriptTags = headMatch[1].match(/<script\b[^>]*>/gi) ?? [];
  let blocking = 0;
  for (const tag of scriptTags) {
    const hasSrc = /\bsrc\s*=/i.test(tag);
    if (!hasSrc) continue;
    const isAsyncOrDefer = /\b(async|defer)\b/i.test(tag);
    const type = getAttr(tag, 'type')?.toLowerCase();
    const isNonBlockingType = type === 'module' || type === 'application/ld+json';
    if (!isAsyncOrDefer && !isNonBlockingType) {
      blocking += 1;
    }
  }
  return blocking;
}

function scoreTtfbStatus(ms: number): MetricStatus {
  if (ms <= 200) return 'good';
  if (ms <= 800) return 'needs-improvement';
  return 'poor';
}

function clampProgress(value: number, goodMax: number, poorMax: number): number {
  if (value <= goodMax) {
    return Math.max(78, Math.round(100 - (value / goodMax) * 22));
  }
  if (value <= poorMax) {
    const ratio = (value - goodMax) / (poorMax - goodMax);
    return Math.max(40, Math.round(75 - ratio * 35));
  }
  return Math.max(15, Math.round(35 - Math.min(20, (value - poorMax) / 100)));
}

async function fetchOptionalPageSpeed(
  url: string,
  strategy: 'mobile' | 'desktop'
): Promise<{
  scores?: VitalsAuditReport['lighthouseScores'];
  metrics?: CoreVitalMetric[];
} | null> {
  const apiKey = process.env.PAGESPEED_API_KEY;
  if (!apiKey) return null;

  try {
    const endpoint = new URL('https://www.googleapis.com/pagespeedonline/v5/runPagespeed');
    endpoint.searchParams.set('url', url);
    endpoint.searchParams.set('strategy', strategy);
    endpoint.searchParams.append('category', 'PERFORMANCE');
    endpoint.searchParams.append('category', 'SEO');
    endpoint.searchParams.append('category', 'ACCESSIBILITY');
    endpoint.searchParams.append('category', 'BEST_PRACTICES');
    endpoint.searchParams.set('key', apiKey);

    const res = await fetch(endpoint.toString(), {
      signal: AbortSignal.timeout(18000),
      cache: 'no-store',
    });
    if (!res.ok) return null;

    const data = await res.json();
    const lhr = data?.lighthouseResult;
    if (!lhr) return null;

    const cats = lhr.categories ?? {};
    const audits = lhr.audits ?? {};

    const toScore = (c: { score?: number | null } | undefined) =>
      typeof c?.score === 'number' ? Math.round(c.score * 100) : null;

    const lcpMs = audits['largest-contentful-paint']?.numericValue ?? null;
    const fcpMs = audits['first-contentful-paint']?.numericValue ?? null;
    const clsVal = audits['cumulative-layout-shift']?.numericValue ?? null;
    const tbtMs = audits['total-blocking-time']?.numericValue ?? null;
    const ttfbMs = audits['server-response-time']?.numericValue ?? null;

    const metrics: CoreVitalMetric[] = [
      {
        id: 'lcp',
        label: 'Largest Contentful Paint',
        shortLabel: 'LCP',
        valueDisplay: lcpMs !== null ? `${(lcpMs / 1000).toFixed(2)} s` : '—',
        numericValue: lcpMs,
        targetDisplay: '< 2.5 s',
        status:
          lcpMs === null
            ? 'measuring'
            : lcpMs <= 2500
              ? 'good'
              : lcpMs <= 4000
                ? 'needs-improvement'
                : 'poor',
        progressPercent: lcpMs !== null ? clampProgress(lcpMs, 2500, 4000) : 0,
        description: 'Measures main-content render speed.',
      },
      {
        id: 'inp',
        label: 'Total Blocking Time (INP Proxy)',
        shortLabel: 'TBT / INP',
        valueDisplay: tbtMs !== null ? `${Math.round(tbtMs)} ms` : '—',
        numericValue: tbtMs,
        targetDisplay: '< 200 ms',
        status:
          tbtMs === null
            ? 'measuring'
            : tbtMs <= 200
              ? 'good'
              : tbtMs <= 600
                ? 'needs-improvement'
                : 'poor',
        progressPercent: tbtMs !== null ? clampProgress(tbtMs, 200, 600) : 0,
        description: 'Main-thread responsiveness during load.',
      },
      {
        id: 'cls',
        label: 'Cumulative Layout Shift',
        shortLabel: 'CLS',
        valueDisplay: clsVal !== null ? clsVal.toFixed(3) : '—',
        numericValue: clsVal,
        targetDisplay: '< 0.10',
        status:
          clsVal === null
            ? 'measuring'
            : clsVal <= 0.1
              ? 'good'
              : clsVal <= 0.25
                ? 'needs-improvement'
                : 'poor',
        progressPercent: clsVal !== null ? clampProgress(clsVal, 0.1, 0.25) : 0,
        description: 'Visual stability without layout jumps.',
      },
      {
        id: 'ttfb',
        label: 'Time to First Byte',
        shortLabel: 'TTFB',
        valueDisplay: ttfbMs !== null ? `${Math.round(ttfbMs)} ms` : '—',
        numericValue: ttfbMs,
        targetDisplay: '< 800 ms',
        status: ttfbMs !== null ? scoreTtfbStatus(ttfbMs) : 'measuring',
        progressPercent: ttfbMs !== null ? clampProgress(ttfbMs, 200, 800) : 0,
        description: 'Server & edge network responsiveness.',
      },
    ];

    if (fcpMs !== null) {
      metrics.splice(3, 0, {
        id: 'fcp',
        label: 'First Contentful Paint',
        shortLabel: 'FCP',
        valueDisplay: `${(fcpMs / 1000).toFixed(2)} s`,
        numericValue: fcpMs,
        targetDisplay: '< 1.8 s',
        status: fcpMs <= 1800 ? 'good' : fcpMs <= 3000 ? 'needs-improvement' : 'poor',
        progressPercent: clampProgress(fcpMs, 1800, 3000),
        description: 'First visible text or image render.',
      });
    }

    return {
      scores: {
        performance: toScore(cats.performance),
        seo: toScore(cats.seo),
        accessibility: toScore(cats.accessibility),
        bestPractices: toScore(cats['best-practices']),
      },
      metrics: metrics.slice(0, 4),
    };
  } catch {
    return null;
  }
}

export async function GET(req: NextRequest) {
  const urlParam = req.nextUrl.searchParams.get('url') ?? '';
  const strategy =
    req.nextUrl.searchParams.get('strategy') === 'desktop' ? 'desktop' : 'mobile';

  try {
    const validatedUrl = await validatePublicUrl(urlParam);
    const { response, finalUrl, ttfbMs } = await fetchWithSafeRedirects(validatedUrl);

    const downloadStart = performance.now();
    const rawBuffer = await response.arrayBuffer();
    const downloadMs = Math.max(1, Math.round(performance.now() - downloadStart));

    const htmlBytes = rawBuffer.byteLength;
    const html = new TextDecoder('utf-8', { fatal: false }).decode(
      rawBuffer.slice(0, MAX_HTML_BYTES)
    );

    const isHttps = finalUrl.startsWith('https://');
    const contentEncoding = response.headers.get('content-encoding') || 'none';
    const cacheControl = response.headers.get('cache-control');

    // Parse HTML SEO & CWV readiness tags
    const titleMatch = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
    const title = titleMatch ? decodeHtmlEntities(titleMatch[1]) : null;
    const metaDescription = extractMetaContent(html, 'description', 'name');
    const canonical = extractCanonical(html);
    const viewport = extractMetaContent(html, 'viewport', 'name');
    const robots = extractMetaContent(html, 'robots', 'name');
    const ogTitle = extractMetaContent(html, 'og:title', 'property');
    const ogDescription = extractMetaContent(html, 'og:description', 'property');
    const ogImage = extractMetaContent(html, 'og:image', 'property');
    const h1Matches = html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi) ?? [];
    const jsonLdSchemas = parseJsonLdTypes(html);

    const imgTags = html.match(/<img\b[^>]*>/gi) ?? [];
    let imagesMissingAlt = 0;
    let lazyOrAsyncImages = 0;
    for (const img of imgTags) {
      const alt = getAttr(img, 'alt');
      if (alt === null) imagesMissingAlt += 1;
      const loading = getAttr(img, 'loading');
      const decoding = getAttr(img, 'decoding');
      if (loading === 'lazy' || decoding === 'async') lazyOrAsyncImages += 1;
    }

    const blockingHeadScripts = countBlockingHeadScripts(html);
    const hasPreconnect = /<link\b[^>]*rel=["'][^"']*preconnect[^"']*["']/i.test(html);

    const speedChecks: AuditCheck[] = [
      {
        id: 'ttfb',
        category: 'speed',
        label: 'Time to First Byte (TTFB)',
        status: ttfbMs <= 200 ? 'pass' : ttfbMs <= 800 ? 'warn' : 'fail',
        detail: `${ttfbMs} ms edge response (target < 200 ms optimal, < 800 ms good)`,
        impact: 'Core Web Vitals',
      },
      {
        id: 'https',
        category: 'speed',
        label: 'HTTPS & TLS Delivery',
        status: isHttps ? 'pass' : 'fail',
        detail: isHttps ? 'Served over encrypted HTTPS' : 'Not using HTTPS encryption',
        impact: 'Security',
      },
      {
        id: 'blocking-scripts',
        category: 'speed',
        label: 'Render-Blocking Head Scripts',
        status: blockingHeadScripts === 0 ? 'pass' : blockingHeadScripts <= 2 ? 'warn' : 'fail',
        detail:
          blockingHeadScripts === 0
            ? '0 synchronous blocking scripts in <head>'
            : `${blockingHeadScripts} blocking script(s) in <head> without defer/async`,
        impact: 'Core Web Vitals',
      },
      {
        id: 'compression',
        category: 'speed',
        label: 'HTTP Compression',
        status: contentEncoding !== 'none' ? 'pass' : 'warn',
        detail:
          contentEncoding !== 'none'
            ? `Compressed via ${contentEncoding}`
            : 'No Content-Encoding header detected on HTML response',
        impact: 'Core Web Vitals',
      },
      {
        id: 'payload',
        category: 'speed',
        label: 'Initial HTML Payload',
        status: htmlBytes <= 150 * 1024 ? 'pass' : htmlBytes <= 350 * 1024 ? 'warn' : 'fail',
        detail: `${(htmlBytes / 1024).toFixed(1)} KB initial document (${downloadMs} ms download)`,
        impact: 'Core Web Vitals',
      },
      {
        id: 'cache',
        category: 'speed',
        label: 'Cache & Resource Hints',
        status: cacheControl || hasPreconnect ? 'pass' : 'warn',
        detail: cacheControl
          ? `Cache-Control: ${cacheControl.slice(0, 48)}`
          : hasPreconnect
            ? 'Preconnect resource hints configured'
            : 'No explicit Cache-Control header on HTML',
        impact: 'Core Web Vitals',
      },
    ];

    const isNoIndex = robots ? /noindex/i.test(robots) : false;
    const descLen = metaDescription?.length ?? 0;

    const seoChecks: AuditCheck[] = [
      {
        id: 'title',
        category: 'seo',
        label: 'Document <title> Tag',
        status: title && title.length >= 20 && title.length <= 65 ? 'pass' : title ? 'warn' : 'fail',
        detail: title
          ? `${title.length} chars — "${title.slice(0, 56)}${title.length > 56 ? '…' : ''}"`
          : 'Missing <title> tag',
        impact: 'Search Ranking',
      },
      {
        id: 'meta-description',
        category: 'seo',
        label: 'Meta Description',
        status:
          metaDescription && descLen >= 70 && descLen <= 165
            ? 'pass'
            : metaDescription
              ? 'warn'
              : 'fail',
        detail: metaDescription
          ? `${descLen} characters (optimal 70–165 chars)`
          : 'Missing meta description tag',
        impact: 'Search Ranking',
      },
      {
        id: 'h1',
        category: 'seo',
        label: 'Primary H1 Heading',
        status: h1Matches.length === 1 ? 'pass' : h1Matches.length > 1 ? 'warn' : 'fail',
        detail:
          h1Matches.length === 1
            ? 'Single primary <h1> heading found'
            : `${h1Matches.length} <h1> tags found (1 recommended)`,
        impact: 'Search Ranking',
      },
      {
        id: 'canonical',
        category: 'seo',
        label: 'Canonical URL',
        status: canonical ? 'pass' : 'warn',
        detail: canonical ? canonical : 'Missing <link rel="canonical">',
        impact: 'Crawl & Social',
      },
      {
        id: 'viewport',
        category: 'seo',
        label: 'Mobile Viewport Meta',
        status: viewport && /width\s*=\s*device-width/i.test(viewport) ? 'pass' : 'fail',
        detail: viewport ? viewport : 'Missing mobile viewport meta tag',
        impact: 'Search Ranking',
      },
      {
        id: 'open-graph',
        category: 'seo',
        label: 'Open Graph Social Tags',
        status: ogTitle && ogDescription ? 'pass' : ogTitle || ogDescription ? 'warn' : 'fail',
        detail:
          ogTitle && ogDescription
            ? `og:title, og:description${ogImage ? ', and og:image' : ''} present`
            : 'Incomplete Open Graph social metadata',
        impact: 'Crawl & Social',
      },
      {
        id: 'json-ld',
        category: 'seo',
        label: 'Structured Data (JSON-LD)',
        status: jsonLdSchemas.length > 0 ? 'pass' : 'warn',
        detail:
          jsonLdSchemas.length > 0
            ? `Schemas: ${jsonLdSchemas.slice(0, 4).join(', ')}`
            : 'No Schema.org JSON-LD blocks detected',
        impact: 'Search Ranking',
      },
      {
        id: 'robots',
        category: 'seo',
        label: 'Search Indexability',
        status: !isNoIndex && response.status < 400 ? 'pass' : 'fail',
        detail: isNoIndex
          ? 'Blocked by robots noindex directive'
          : `HTTP ${response.status} — indexable`,
        impact: 'Crawl & Social',
      },
      {
        id: 'images',
        category: 'seo',
        label: 'Image Alt Attributes',
        status: imagesMissingAlt === 0 ? 'pass' : imagesMissingAlt <= 2 ? 'warn' : 'fail',
        detail:
          imgTags.length === 0
            ? 'No inline <img> elements in initial HTML'
            : `${imgTags.length - imagesMissingAlt}/${imgTags.length} images include alt text (${lazyOrAsyncImages} lazy/async)`,
        impact: 'Search Ranking',
      },
    ];

    const scoreFromChecks = (checks: AuditCheck[]) => {
      const points = checks.reduce(
        (acc, c) => acc + (c.status === 'pass' ? 1 : c.status === 'warn' ? 0.5 : 0),
        0
      );
      return Math.round((points / checks.length) * 100);
    };

    const psi = await fetchOptionalPageSpeed(finalUrl, strategy);

    const defaultVitals: CoreVitalMetric[] = [
      {
        id: 'ttfb',
        label: 'Time to First Byte',
        shortLabel: 'TTFB',
        valueDisplay: `${ttfbMs} ms`,
        numericValue: ttfbMs,
        targetDisplay: '< 800 ms',
        status: scoreTtfbStatus(ttfbMs),
        progressPercent: clampProgress(ttfbMs, 200, 800),
        description: 'Measured live edge server response time.',
      },
      {
        id: 'fcp',
        label: 'HTML Transfer Time',
        shortLabel: 'Doc Load',
        valueDisplay: `${ttfbMs + downloadMs} ms`,
        numericValue: ttfbMs + downloadMs,
        targetDisplay: '< 500 ms',
        status:
          ttfbMs + downloadMs <= 500
            ? 'good'
            : ttfbMs + downloadMs <= 1200
              ? 'needs-improvement'
              : 'poor',
        progressPercent: clampProgress(ttfbMs + downloadMs, 500, 1200),
        description: 'Total network fetch and HTML stream duration.',
      },
      {
        id: 'lcp',
        label: 'Document Weight',
        shortLabel: 'HTML Size',
        valueDisplay: `${(htmlBytes / 1024).toFixed(1)} KB`,
        numericValue: htmlBytes,
        targetDisplay: '< 150 KB',
        status:
          htmlBytes <= 150 * 1024
            ? 'good'
            : htmlBytes <= 350 * 1024
              ? 'needs-improvement'
              : 'poor',
        progressPercent: clampProgress(htmlBytes / 1024, 150, 350),
        description: 'Initial HTML payload delivered to the browser.',
      },
      {
        id: 'inp',
        label: 'Blocking Head Scripts',
        shortLabel: 'Blocking JS',
        valueDisplay: `${blockingHeadScripts}`,
        numericValue: blockingHeadScripts,
        targetDisplay: '0 scripts',
        status:
          blockingHeadScripts === 0
            ? 'good'
            : blockingHeadScripts <= 2
              ? 'needs-improvement'
              : 'poor',
        progressPercent: blockingHeadScripts === 0 ? 100 : blockingHeadScripts <= 2 ? 60 : 25,
        description: 'Synchronous scripts delaying first paint.',
      },
    ];

    const report: VitalsAuditReport = {
      source: psi ? 'pagespeed-live' : 'server-audit',
      url: validatedUrl.toString(),
      finalUrl,
      strategy,
      analyzedAt: new Date().toISOString(),
      httpStatus: response.status,
      isHttps,
      ttfbMs,
      downloadMs,
      htmlBytes,
      compression: contentEncoding,
      cacheControl,
      lighthouseScores: psi?.scores,
      coreVitals: psi?.metrics ?? defaultVitals,
      speedChecks,
      seoChecks,
      seoScore: psi?.scores?.seo ?? scoreFromChecks(seoChecks),
      speedScore: psi?.scores?.performance ?? scoreFromChecks(speedChecks),
      summary: {
        title,
        descriptionLength: descLen,
        h1Count: h1Matches.length,
        jsonLdSchemas,
        imageCount: imgTags.length,
        imagesMissingAlt,
        blockingHeadScripts,
      },
    };

    return NextResponse.json(report);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Unable to complete site audit right now.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
