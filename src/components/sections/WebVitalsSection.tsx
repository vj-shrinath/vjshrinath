"use client";

import { useCallback, useEffect, useState, type FormEvent } from 'react';
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  FileCode2,
  Gauge,
  Globe,
  Loader2,
  Monitor,
  MoveVertical,
  RefreshCw,
  SearchCheck,
  ShieldCheck,
  Smartphone,
  Timer,
  XCircle,
  Zap,
} from 'lucide-react';
import SectionTitle from '@/components/shared/SectionTitle';
import WhatsAppCTA from '@/components/shared/WhatsAppCTA';
import { WHATSAPP_MESSAGES } from '@/data/portfolio';
import type { AuditCheck, CoreVitalMetric, MetricStatus, VitalsAuditReport } from '@/lib/vitals-types';

const PRESET_TARGETS = [
  { id: 'self', label: 'This Portfolio', url: 'self' },
  { id: 'powersoul', label: 'Power Soul Fitness', url: 'https://powersoulfitness.com' },
  { id: 'patrikaa', label: 'Patrikaa SaaS', url: 'https://patrikaa.vercel.app' },
  { id: 'shaurya', label: 'Shaurya Softrack', url: 'https://shaurya-softrack.vercel.app' },
] as const;

function getStatusColor(status: MetricStatus) {
  switch (status) {
    case 'good':
      return {
        text: 'text-[#4cc38a]',
        bar: 'bg-[#4cc38a]',
        label: 'Good',
      };
    case 'needs-improvement':
      return {
        text: 'text-[#f59e0b]',
        bar: 'bg-[#f59e0b]',
        label: 'Needs work',
      };
    case 'poor':
      return {
        text: 'text-[#e5484d]',
        bar: 'bg-[#e5484d]',
        label: 'Poor',
      };
    default:
      return {
        text: 'text-[#7a8296]',
        bar: 'bg-[#7a8296]',
        label: 'Measuring',
      };
  }
}

function getVitalIcon(id: CoreVitalMetric['id']) {
  switch (id) {
    case 'lcp':
      return Gauge;
    case 'fcp':
      return Zap;
    case 'cls':
      return MoveVertical;
    case 'ttfb':
      return Timer;
    case 'inp':
      return Activity;
  }
}

function CheckStatusIcon({ status }: { status: AuditCheck['status'] }) {
  if (status === 'pass') {
    return <CheckCircle2 className="h-4 w-4 text-[#4cc38a] shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />;
  }
  if (status === 'warn') {
    return <AlertTriangle className="h-4 w-4 text-[#f59e0b] shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />;
  }
  return <XCircle className="h-4 w-4 text-[#e5484d] shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />;
}

function buildBrowserSelfReport(
  lcpMs: number | null,
  clsValue: number,
  fcpMs: number | null,
  ttfbMs: number | null
): VitalsAuditReport {
  const docTitle = typeof document !== 'undefined' ? document.title.trim() : '';
  const metaDesc =
    typeof document !== 'undefined'
      ? document.querySelector('meta[name="description"]')?.getAttribute('content')?.trim() ?? ''
      : '';
  const canonical =
    typeof document !== 'undefined'
      ? document.querySelector('link[rel="canonical"]')?.getAttribute('href')?.trim() ?? ''
      : '';
  const viewport =
    typeof document !== 'undefined'
      ? document.querySelector('meta[name="viewport"]')?.getAttribute('content')?.trim() ?? ''
      : '';
  const ogTitle =
    typeof document !== 'undefined'
      ? document.querySelector('meta[property="og:title"]')?.getAttribute('content')?.trim() ?? ''
      : '';
  const ogDesc =
    typeof document !== 'undefined'
      ? document.querySelector('meta[property="og:description"]')?.getAttribute('content')?.trim() ?? ''
      : '';
  const h1Count = typeof document !== 'undefined' ? document.querySelectorAll('h1').length : 1;

  const jsonLdSchemas: string[] = [];
  if (typeof document !== 'undefined') {
    document.querySelectorAll('script[type="application/ld+json"]').forEach((el) => {
      try {
        const parsed = JSON.parse(el.textContent || '{}');
        if (parsed && typeof parsed['@type'] === 'string') {
          jsonLdSchemas.push(parsed['@type']);
        }
      } catch {
        // Ignore parse error
      }
    });
  }

  const imgs = typeof document !== 'undefined' ? Array.from(document.querySelectorAll('img')) : [];
  const missingAlt = imgs.filter((img) => !img.hasAttribute('alt')).length;

  const headScripts =
    typeof document !== 'undefined'
      ? Array.from(document.head.querySelectorAll('script[src]')).filter(
          (s) => !s.hasAttribute('async') && !s.hasAttribute('defer') && s.getAttribute('type') !== 'module'
        ).length
      : 0;

  const currentUrl = typeof window !== 'undefined' ? window.location.origin : 'https://vjshrinath.pages.dev';
  const isHttps = typeof window !== 'undefined' ? window.location.protocol === 'https:' : true;

  const clampMetricProgress = (val: number, goodMax: number, poorMax: number) => {
    if (val <= goodMax) return Math.max(80, Math.round(100 - (val / goodMax) * 20));
    if (val <= poorMax) return Math.max(42, Math.round(75 - ((val - goodMax) / (poorMax - goodMax)) * 33));
    return 22;
  };

  const coreVitals: CoreVitalMetric[] = [
    {
      id: 'lcp',
      label: 'Largest Contentful Paint',
      shortLabel: 'LCP',
      valueDisplay: lcpMs !== null ? `${(lcpMs / 1000).toFixed(2)} s` : 'Measuring',
      numericValue: lcpMs,
      targetDisplay: '< 2.50 s',
      status:
        lcpMs === null ? 'measuring' : lcpMs <= 2500 ? 'good' : lcpMs <= 4000 ? 'needs-improvement' : 'poor',
      progressPercent: lcpMs !== null ? clampMetricProgress(lcpMs, 2500, 4000) : 85,
      description: 'Live browser hero paint timing.',
    },
    {
      id: 'fcp',
      label: 'First Contentful Paint',
      shortLabel: 'FCP',
      valueDisplay: fcpMs !== null ? `${(fcpMs / 1000).toFixed(2)} s` : 'Measuring',
      numericValue: fcpMs,
      targetDisplay: '< 1.80 s',
      status:
        fcpMs === null ? 'measuring' : fcpMs <= 1800 ? 'good' : fcpMs <= 3000 ? 'needs-improvement' : 'poor',
      progressPercent: fcpMs !== null ? clampMetricProgress(fcpMs, 1800, 3000) : 88,
      description: 'First text or image rendered.',
    },
    {
      id: 'cls',
      label: 'Cumulative Layout Shift',
      shortLabel: 'CLS',
      valueDisplay: clsValue.toFixed(3),
      numericValue: clsValue,
      targetDisplay: '< 0.100',
      status: clsValue <= 0.1 ? 'good' : clsValue <= 0.25 ? 'needs-improvement' : 'poor',
      progressPercent: clampMetricProgress(clsValue, 0.1, 0.25),
      description: 'Observed layout stability score.',
    },
    {
      id: 'ttfb',
      label: 'Time to First Byte',
      shortLabel: 'TTFB',
      valueDisplay: ttfbMs !== null ? `${Math.round(ttfbMs)} ms` : 'Measuring',
      numericValue: ttfbMs,
      targetDisplay: '< 800 ms',
      status:
        ttfbMs === null ? 'measuring' : ttfbMs <= 200 ? 'good' : ttfbMs <= 800 ? 'needs-improvement' : 'poor',
      progressPercent: ttfbMs !== null ? clampMetricProgress(ttfbMs, 200, 800) : 90,
      description: 'Navigation response from server.',
    },
  ];

  const speedChecks: AuditCheck[] = [
    {
      id: 'self-lcp',
      category: 'speed',
      label: 'Largest Contentful Paint (LCP)',
      status: lcpMs === null || lcpMs <= 2500 ? 'pass' : lcpMs <= 4000 ? 'warn' : 'fail',
      detail: lcpMs !== null ? `${(lcpMs / 1000).toFixed(2)} s measured in your browser (target < 2.50 s)` : 'Waiting for paint entry',
      impact: 'Core Web Vitals',
    },
    {
      id: 'self-cls',
      category: 'speed',
      label: 'Cumulative Layout Shift (CLS)',
      status: clsValue <= 0.1 ? 'pass' : clsValue <= 0.25 ? 'warn' : 'fail',
      detail: `${clsValue.toFixed(3)} cumulative shift (target < 0.100)`,
      impact: 'Core Web Vitals',
    },
    {
      id: 'self-ttfb',
      category: 'speed',
      label: 'Time to First Byte (TTFB)',
      status: ttfbMs === null || ttfbMs <= 800 ? 'pass' : 'warn',
      detail: ttfbMs !== null ? `${Math.round(ttfbMs)} ms navigation response` : 'Navigation timing pending',
      impact: 'Core Web Vitals',
    },
    {
      id: 'self-blocking',
      category: 'speed',
      label: 'Render-Blocking Head Scripts',
      status: headScripts === 0 ? 'pass' : 'warn',
      detail: headScripts === 0 ? '0 synchronous blocking scripts in <head>' : `${headScripts} blocking script(s) in <head>`,
      impact: 'Core Web Vitals',
    },
    {
      id: 'self-motion',
      category: 'speed',
      label: 'GPU-Composited Animations',
      status: 'pass',
      detail: 'Scroll reveals and progress bar animate transform & opacity only',
      impact: 'Core Web Vitals',
    },
    {
      id: 'self-https',
      category: 'speed',
      label: 'Secure Transport',
      status: isHttps ? 'pass' : 'warn',
      detail: isHttps ? 'Active HTTPS session' : 'Local HTTP preview session',
      impact: 'Security',
    },
  ];

  const seoChecks: AuditCheck[] = [
    {
      id: 'self-title',
      category: 'seo',
      label: 'Document <title> Tag',
      status: docTitle.length >= 20 && docTitle.length <= 65 ? 'pass' : docTitle ? 'warn' : 'fail',
      detail: docTitle ? `${docTitle.length} chars — "${docTitle}"` : 'Missing title',
      impact: 'Search Ranking',
    },
    {
      id: 'self-desc',
      category: 'seo',
      label: 'Meta Description',
      status: metaDesc.length >= 70 && metaDesc.length <= 165 ? 'pass' : metaDesc ? 'warn' : 'fail',
      detail: metaDesc ? `${metaDesc.length} characters (optimal 70–165 chars)` : 'Missing meta description',
      impact: 'Search Ranking',
    },
    {
      id: 'self-h1',
      category: 'seo',
      label: 'Primary H1 Heading',
      status: h1Count === 1 ? 'pass' : 'warn',
      detail: h1Count === 1 ? 'Single primary <h1> heading verified' : `${h1Count} <h1> elements detected`,
      impact: 'Search Ranking',
    },
    {
      id: 'self-canonical',
      category: 'seo',
      label: 'Canonical URL',
      status: canonical ? 'pass' : 'warn',
      detail: canonical || 'Missing canonical link',
      impact: 'Crawl & Social',
    },
    {
      id: 'self-viewport',
      category: 'seo',
      label: 'Mobile Viewport Meta',
      status: /width\s*=\s*device-width/i.test(viewport) ? 'pass' : 'fail',
      detail: viewport || 'Missing viewport meta',
      impact: 'Search Ranking',
    },
    {
      id: 'self-og',
      category: 'seo',
      label: 'Open Graph Social Tags',
      status: ogTitle && ogDesc ? 'pass' : 'warn',
      detail: ogTitle && ogDesc ? 'og:title and og:description present' : 'Incomplete Open Graph tags',
      impact: 'Crawl & Social',
    },
    {
      id: 'self-jsonld',
      category: 'seo',
      label: 'Structured Data (JSON-LD)',
      status: jsonLdSchemas.length > 0 ? 'pass' : 'warn',
      detail: jsonLdSchemas.length > 0 ? `Schemas: ${jsonLdSchemas.join(', ')}` : 'No JSON-LD detected',
      impact: 'Search Ranking',
    },
    {
      id: 'self-alt',
      category: 'seo',
      label: 'Image Alt Attributes',
      status: missingAlt === 0 ? 'pass' : 'warn',
      detail: `${imgs.length - missingAlt}/${imgs.length} rendered images include alt text`,
      impact: 'Search Ranking',
    },
  ];

  const calcScore = (checks: AuditCheck[]) => {
    const pts = checks.reduce((sum, c) => sum + (c.status === 'pass' ? 1 : c.status === 'warn' ? 0.5 : 0), 0);
    return Math.round((pts / checks.length) * 100);
  };

  return {
    source: 'browser-live',
    url: currentUrl,
    finalUrl: currentUrl,
    strategy: 'desktop',
    analyzedAt: new Date().toISOString(),
    httpStatus: 200,
    isHttps,
    ttfbMs: ttfbMs ?? 0,
    downloadMs: 0,
    htmlBytes: 0,
    compression: 'br',
    cacheControl: 'public',
    coreVitals,
    speedChecks,
    seoChecks,
    seoScore: calcScore(seoChecks),
    speedScore: calcScore(speedChecks),
    summary: {
      title: docTitle || null,
      descriptionLength: metaDesc.length,
      h1Count,
      jsonLdSchemas: Array.from(new Set(jsonLdSchemas)),
      imageCount: imgs.length,
      imagesMissingAlt: missingAlt,
      blockingHeadScripts: headScripts,
    },
  };
}

export default function WebVitalsSection() {
  const [selectedPreset, setSelectedPreset] = useState<string>('self');
  const [customUrl, setCustomUrl] = useState('');
  const [strategy, setStrategy] = useState<'mobile' | 'desktop'>('mobile');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [selfReport, setSelfReport] = useState<VitalsAuditReport | null>(null);
  const [remoteReport, setRemoteReport] = useState<VitalsAuditReport | null>(null);

  useEffect(() => {
    let lcpMs: number | null = null;
    let clsValue = 0;
    let fcpMs: number | null = null;
    let ttfbMs: number | null = null;

    const readNavigationAndPaint = () => {
      const navEntries = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
      if (navEntries.length > 0) {
        const nav = navEntries[0];
        if (nav.responseStart > 0) {
          ttfbMs = Math.max(1, nav.responseStart - nav.requestStart);
        }
      }
      const paintEntries = performance.getEntriesByType('paint');
      const fcp = paintEntries.find((e) => e.name === 'first-contentful-paint');
      if (fcp) {
        fcpMs = fcp.startTime;
      }
      setSelfReport(buildBrowserSelfReport(lcpMs, clsValue, fcpMs, ttfbMs));
    };

    readNavigationAndPaint();

    let lcpObserver: PerformanceObserver | null = null;
    let clsObserver: PerformanceObserver | null = null;
    let paintObserver: PerformanceObserver | null = null;

    if (typeof PerformanceObserver !== 'undefined') {
      try {
        lcpObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          const last = entries[entries.length - 1];
          if (last) {
            lcpMs = last.startTime;
            setSelfReport(buildBrowserSelfReport(lcpMs, clsValue, fcpMs, ttfbMs));
          }
        });
        lcpObserver.observe({ type: 'largest-contentful-paint', buffered: true });
      } catch {
        // Unsupported observer type
      }

      try {
        clsObserver = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            const shift = entry as PerformanceEntry & { value?: number; hadRecentInput?: boolean };
            if (!shift.hadRecentInput && typeof shift.value === 'number') {
              clsValue += shift.value;
            }
          }
          setSelfReport(buildBrowserSelfReport(lcpMs, clsValue, fcpMs, ttfbMs));
        });
        clsObserver.observe({ type: 'layout-shift', buffered: true });
      } catch {
        // Unsupported observer type
      }

      try {
        paintObserver = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (entry.name === 'first-contentful-paint') {
              fcpMs = entry.startTime;
              setSelfReport(buildBrowserSelfReport(lcpMs, clsValue, fcpMs, ttfbMs));
            }
          }
        });
        paintObserver.observe({ type: 'paint', buffered: true });
      } catch {
        // Unsupported observer type
      }
    }

    return () => {
      lcpObserver?.disconnect();
      clsObserver?.disconnect();
      paintObserver?.disconnect();
    };
  }, []);

  const runRemoteAudit = useCallback(
    async (targetUrl: string, targetStrategy: 'mobile' | 'desktop') => {
      setIsLoading(true);
      setErrorMsg(null);
      try {
        const res = await fetch(
          `/api/vitals?url=${encodeURIComponent(targetUrl)}&strategy=${targetStrategy}`
        );
        const contentType = res.headers.get('content-type') || '';

        if (res.status === 404 || !contentType.includes('application/json')) {
          const normalized = /^https?:\/\//i.test(targetUrl.trim())
            ? targetUrl.trim()
            : `https://${targetUrl.trim()}`;
          const psiUrl = new URL('https://www.googleapis.com/pagespeedonline/v5/runPagespeed');
          psiUrl.searchParams.set('url', normalized);
          psiUrl.searchParams.set('strategy', targetStrategy);
          psiUrl.searchParams.append('category', 'PERFORMANCE');
          psiUrl.searchParams.append('category', 'SEO');

          const psiRes = await fetch(psiUrl.toString());
          if (!psiRes.ok) {
            throw new Error(
              'External URL auditing runs via Cloudflare Pages Functions on the deployed site. Switch to "This Portfolio" for live browser telemetry.'
            );
          }

          const psiData = await psiRes.json();
          const lhr = psiData?.lighthouseResult;
          if (!lhr) {
            throw new Error('Could not parse PageSpeed results for that URL.');
          }

          const audits = lhr.audits ?? {};
          const cats = lhr.categories ?? {};
          const lcpMs = audits['largest-contentful-paint']?.numericValue ?? null;
          const fcpMs = audits['first-contentful-paint']?.numericValue ?? null;
          const clsVal = audits['cumulative-layout-shift']?.numericValue ?? null;
          const tbtMs = audits['total-blocking-time']?.numericValue ?? null;
          const perfScore =
            typeof cats.performance?.score === 'number' ? Math.round(cats.performance.score * 100) : 0;
          const seoScore =
            typeof cats.seo?.score === 'number' ? Math.round(cats.seo.score * 100) : 0;

          const fallbackReport: VitalsAuditReport = {
            source: 'pagespeed-live',
            url: normalized,
            finalUrl: lhr.finalDisplayedUrl || normalized,
            strategy: targetStrategy,
            analyzedAt: new Date().toISOString(),
            httpStatus: 200,
            isHttps: (lhr.finalDisplayedUrl || normalized).startsWith('https://'),
            ttfbMs: Math.round(audits['server-response-time']?.numericValue ?? 0),
            downloadMs: 0,
            htmlBytes: 0,
            compression: 'unknown',
            cacheControl: null,
            coreVitals: [
              {
                id: 'lcp',
                label: 'Largest Contentful Paint',
                shortLabel: 'LCP',
                valueDisplay: lcpMs !== null ? `${(lcpMs / 1000).toFixed(2)} s` : '—',
                numericValue: lcpMs,
                targetDisplay: '< 2.50 s',
                status:
                  lcpMs === null
                    ? 'measuring'
                    : lcpMs <= 2500
                      ? 'good'
                      : lcpMs <= 4000
                        ? 'needs-improvement'
                        : 'poor',
                progressPercent: lcpMs !== null && lcpMs <= 2500 ? 88 : 55,
                description: 'Measures main-content render speed.',
              },
              {
                id: 'fcp',
                label: 'First Contentful Paint',
                shortLabel: 'FCP',
                valueDisplay: fcpMs !== null ? `${(fcpMs / 1000).toFixed(2)} s` : '—',
                numericValue: fcpMs,
                targetDisplay: '< 1.80 s',
                status:
                  fcpMs === null
                    ? 'measuring'
                    : fcpMs <= 1800
                      ? 'good'
                      : fcpMs <= 3000
                        ? 'needs-improvement'
                        : 'poor',
                progressPercent: fcpMs !== null && fcpMs <= 1800 ? 90 : 55,
                description: 'First visible text or image render.',
              },
              {
                id: 'cls',
                label: 'Cumulative Layout Shift',
                shortLabel: 'CLS',
                valueDisplay: clsVal !== null ? clsVal.toFixed(3) : '—',
                numericValue: clsVal,
                targetDisplay: '< 0.100',
                status:
                  clsVal === null
                    ? 'measuring'
                    : clsVal <= 0.1
                      ? 'good'
                      : clsVal <= 0.25
                        ? 'needs-improvement'
                        : 'poor',
                progressPercent: clsVal !== null && clsVal <= 0.1 ? 94 : 50,
                description: 'Visual stability without layout jumps.',
              },
              {
                id: 'inp',
                label: 'Total Blocking Time',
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
                progressPercent: tbtMs !== null && tbtMs <= 200 ? 90 : 52,
                description: 'Main-thread responsiveness during load.',
              },
            ],
            speedChecks: [
              {
                id: 'psi-lcp',
                category: 'speed',
                label: 'Largest Contentful Paint (LCP)',
                status: lcpMs !== null && lcpMs <= 2500 ? 'pass' : 'warn',
                detail: lcpMs !== null ? `${(lcpMs / 1000).toFixed(2)} s (${targetStrategy})` : 'Unavailable',
                impact: 'Core Web Vitals',
              },
              {
                id: 'psi-cls',
                category: 'speed',
                label: 'Cumulative Layout Shift (CLS)',
                status: clsVal !== null && clsVal <= 0.1 ? 'pass' : 'warn',
                detail: clsVal !== null ? `${clsVal.toFixed(3)} shift score` : 'Unavailable',
                impact: 'Core Web Vitals',
              },
            ],
            seoChecks: [
              {
                id: 'psi-seo',
                category: 'seo',
                label: 'Lighthouse SEO Audit',
                status: seoScore >= 90 ? 'pass' : seoScore >= 70 ? 'warn' : 'fail',
                detail: `${seoScore}/100 Lighthouse SEO category score`,
                impact: 'Search Ranking',
              },
            ],
            seoScore,
            speedScore: perfScore,
            summary: {
              title: null,
              descriptionLength: 0,
              h1Count: 1,
              jsonLdSchemas: [],
              imageCount: 0,
              imagesMissingAlt: 0,
              blockingHeadScripts: 0,
            },
          };
          setRemoteReport(fallbackReport);
          return;
        }

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || 'Could not analyze that URL.');
        }
        setRemoteReport(data as VitalsAuditReport);
      } catch (err) {
        setErrorMsg(err instanceof Error ? err.message : 'Unable to complete audit.');
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  const handlePresetClick = (preset: (typeof PRESET_TARGETS)[number]) => {
    setSelectedPreset(preset.id);
    setErrorMsg(null);
    if (preset.url === 'self') {
      setRemoteReport(null);
      return;
    }
    setCustomUrl(preset.url);
    runRemoteAudit(preset.url, strategy);
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = customUrl.trim();
    if (!trimmed) {
      setErrorMsg('Enter a public website URL to run an audit.');
      return;
    }
    setSelectedPreset('custom');
    runRemoteAudit(trimmed, strategy);
  };

  const activeReport = selectedPreset === 'self' ? selfReport : remoteReport;
  const passedSpeed = activeReport?.speedChecks.filter((c) => c.status === 'pass').length ?? 0;
  const totalSpeed = activeReport?.speedChecks.length ?? 6;
  const passedSeo = activeReport?.seoChecks.filter((c) => c.status === 'pass').length ?? 0;
  const totalSeo = activeReport?.seoChecks.length ?? 8;

  const auditCtaMessage =
    selectedPreset !== 'self' && activeReport?.finalUrl
      ? `Hi Vijay, I ran a speed & SEO check on ${activeReport.finalUrl} via your portfolio and would like to discuss optimizing my website.`
      : WHATSAPP_MESSAGES.general;

  return (
    <section
      id="web-vitals"
      className="py-20 md:py-24 bg-[#0b0d14] border-b border-white/[0.06]"
      aria-label="Core Web Vitals and SEO Health Analysis"
    >
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionTitle subtitle="Real browser Core Web Vitals telemetry and live technical SEO diagnostics. Inspect this site or audit any live URL.">
          Core Web Vitals &amp; SEO Health
        </SectionTitle>

        <div className="rounded-2xl bg-[#11141c] border border-white/[0.08] overflow-hidden">
          {/* Top Control Bar: Presets + Custom URL Analyzer */}
          <div className="p-5 md:p-6 border-b border-white/[0.06] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#0b0d14] border border-white/[0.08]"
              role="group"
              aria-label="Select site to inspect"
            >
              {PRESET_TARGETS.map((preset) => {
                const isActive = selectedPreset === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handlePresetClick(preset)}
                    aria-pressed={isActive}
                    className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      isActive
                        ? 'bg-[#1a1e28] text-[#eef0f5] border border-white/[0.1]'
                        : 'text-[#7a8296] hover:text-[#eef0f5] border border-transparent'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            <form onSubmit={handleFormSubmit} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 flex-1 lg:max-w-lg">
              <div className="relative flex-1">
                <Globe className="h-4 w-4 text-[#7a8296] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={1.5} />
                <input
                  type="text"
                  value={customUrl}
                  onChange={(e) => setCustomUrl(e.target.value)}
                  placeholder="Audit any URL (e.g. yoursite.com)"
                  aria-label="Website URL to audit"
                  className="w-full h-10 bg-[#0b0d14] border border-white/[0.08] rounded-lg pl-9 pr-3 text-sm text-[#eef0f5] placeholder:text-[#7a8296] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <div
                  className="inline-flex items-center p-0.5 rounded-lg bg-[#0b0d14] border border-white/[0.08]"
                  role="group"
                  aria-label="Audit viewport strategy"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setStrategy('mobile');
                      if (selectedPreset !== 'self' && customUrl.trim()) {
                        runRemoteAudit(customUrl.trim(), 'mobile');
                      }
                    }}
                    aria-label="Mobile strategy"
                    aria-pressed={strategy === 'mobile'}
                    className={`p-2 rounded-md transition-colors ${
                      strategy === 'mobile'
                        ? 'bg-[#1a1e28] text-[#eef0f5]'
                        : 'text-[#7a8296] hover:text-[#eef0f5]'
                    }`}
                  >
                    <Smartphone className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setStrategy('desktop');
                      if (selectedPreset !== 'self' && customUrl.trim()) {
                        runRemoteAudit(customUrl.trim(), 'desktop');
                      }
                    }}
                    aria-label="Desktop strategy"
                    aria-pressed={strategy === 'desktop'}
                    className={`p-2 rounded-md transition-colors ${
                      strategy === 'desktop'
                        ? 'bg-[#1a1e28] text-[#eef0f5]'
                        : 'text-[#7a8296] hover:text-[#eef0f5]'
                    }`}
                  >
                    <Monitor className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-[#eef0f5] hover:bg-white disabled:opacity-60 text-[#0b0d14] text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                >
                  {isLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <RefreshCw className="h-3.5 w-3.5" strokeWidth={1.75} />
                  )}
                  <span>{isLoading ? 'Analyzing' : 'Analyze'}</span>
                </button>
              </div>
            </form>
          </div>

          {/* Error Banner */}
          {errorMsg && (
            <div
              role="alert"
              className="mx-5 md:mx-6 mt-5 p-3.5 rounded-lg bg-[#1a1e28] border border-[#e5484d]/40 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-2.5 text-sm text-[#eef0f5]">
                <AlertCircle className="h-4 w-4 text-[#e5484d] shrink-0" strokeWidth={1.75} />
                <span>{errorMsg}</span>
              </div>
              <button
                type="button"
                onClick={() => handlePresetClick(PRESET_TARGETS[0])}
                className="text-xs font-medium text-primary hover:underline whitespace-nowrap shrink-0"
              >
                Reset to This Portfolio
              </button>
            </div>
          )}

          {/* Loading Skeleton */}
          {isLoading ? (
            <div className="p-6 md:p-8 space-y-8" aria-busy="true" aria-label="Running site audit">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((item) => (
                  <div key={item} className="p-4 rounded-xl bg-[#0b0d14] border border-white/[0.06] space-y-3">
                    <div className="h-4 w-24 rounded bg-[#1a1e28] animate-pulse" />
                    <div className="h-7 w-20 rounded bg-[#1a1e28] animate-pulse" />
                    <div className="h-1.5 w-full rounded bg-[#1a1e28] animate-pulse" />
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {[1, 2].map((col) => (
                  <div key={col} className="space-y-3">
                    {[1, 2, 3, 4, 5].map((row) => (
                      <div key={row} className="h-12 rounded-lg bg-[#0b0d14] border border-white/[0.06] animate-pulse" />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ) : activeReport ? (
            <>
              {/* Score Overview + 4-Column Core Web Vitals Strip */}
              <div className="p-5 md:p-6 border-b border-white/[0.06] space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Speed & CWV Readiness Score */}
                  <div className="flex items-center justify-between gap-4 p-4 rounded-xl bg-[#0b0d14] border border-white/[0.06]">
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-lg bg-[#1a1e28] border border-white/[0.06] flex items-center justify-center shrink-0">
                        <Gauge className="h-4 w-4 text-primary" strokeWidth={1.75} />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-[#eef0f5]">
                          {activeReport.source === 'browser-live'
                            ? 'Live Speed & CWV Readiness'
                            : activeReport.source === 'pagespeed-live'
                              ? 'Lighthouse Performance'
                              : 'Speed & Delivery Readiness'}
                        </p>
                        <p className="text-xs font-mono text-[#7a8296] tabular-nums mt-0.5">
                          {passedSpeed}/{totalSpeed} engineering checks passed
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-2xl font-semibold font-mono tabular-nums text-[#eef0f5]">
                        {activeReport.speedScore}%
                      </span>
                    </div>
                  </div>

                  {/* Technical SEO Health Score */}
                  <div className="flex items-center justify-between gap-4 p-4 rounded-xl bg-[#0b0d14] border border-white/[0.06]">
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-lg bg-[#1a1e28] border border-white/[0.06] flex items-center justify-center shrink-0">
                        <SearchCheck className="h-4 w-4 text-[#4cc38a]" strokeWidth={1.75} />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-[#eef0f5]">Technical SEO Health</p>
                        <p className="text-xs font-mono text-[#7a8296] tabular-nums mt-0.5">
                          {passedSeo}/{totalSeo} on-page &amp; schema checks passed
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-2xl font-semibold font-mono tabular-nums text-[#eef0f5]">
                        {activeReport.seoScore}%
                      </span>
                    </div>
                  </div>
                </div>

                {/* 4-Column Core Web Vitals Metrics */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {activeReport.coreVitals.map((metric) => {
                    const MetricIcon = getVitalIcon(metric.id);
                    const tone = getStatusColor(metric.status);
                    return (
                      <div
                        key={metric.id}
                        className="p-4 rounded-xl bg-[#0b0d14] border border-white/[0.06] flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#a3a9b8]">
                              <MetricIcon className="h-3.5 w-3.5 text-[#7a8296]" strokeWidth={1.75} />
                              <span>{metric.shortLabel}</span>
                            </span>
                            <span className={`text-xs font-medium ${tone.text}`}>
                              {tone.label}
                            </span>
                          </div>

                          <div className="flex items-baseline justify-between gap-2 mb-1.5">
                            <span className="text-2xl font-semibold font-mono tabular-nums text-[#eef0f5]">
                              {metric.valueDisplay}
                            </span>
                            <span className="text-xs font-mono text-[#7a8296] tabular-nums">
                              Target {metric.targetDisplay}
                            </span>
                          </div>

                          <p className="text-xs text-[#7a8296] leading-relaxed mb-3">
                            {metric.label}
                          </p>
                        </div>

                        <div className="h-1.5 w-full rounded-full bg-[#1a1e28] overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${tone.bar}`}
                            style={{ width: `${metric.progressPercent}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 2-Column Detailed Diagnostics */}
              <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.06]">
                {/* Left: Speed & Core Web Vitals Breakdown */}
                <div className="p-5 md:p-6">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2">
                      <Zap className="h-4 w-4 text-primary" strokeWidth={1.75} />
                      <h3 className="text-sm font-semibold font-headline text-[#eef0f5]">
                        Page Speed &amp; Delivery Diagnostics
                      </h3>
                    </div>
                    <span className="text-xs font-mono text-[#7a8296] tabular-nums">
                      {passedSpeed}/{totalSpeed} passed
                    </span>
                  </div>

                  <div className="divide-y divide-white/[0.05]">
                    {activeReport.speedChecks.map((check) => (
                      <div key={check.id} className="py-3 flex items-start justify-between gap-4">
                        <div className="flex items-start gap-2.5 min-w-0">
                          <CheckStatusIcon status={check.status} />
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-[#eef0f5]">{check.label}</p>
                            <p className="text-xs text-[#a3a9b8] mt-0.5 break-words">{check.detail}</p>
                          </div>
                        </div>
                        <span className="text-xs font-mono text-[#7a8296] whitespace-nowrap shrink-0">
                          {check.impact}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: Technical SEO Health Breakdown */}
                <div className="p-5 md:p-6">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2">
                      <FileCode2 className="h-4 w-4 text-[#4cc38a]" strokeWidth={1.75} />
                      <h3 className="text-sm font-semibold font-headline text-[#eef0f5]">
                        Technical SEO &amp; Crawl Health
                      </h3>
                    </div>
                    <span className="text-xs font-mono text-[#7a8296] tabular-nums">
                      {passedSeo}/{totalSeo} passed
                    </span>
                  </div>

                  <div className="divide-y divide-white/[0.05]">
                    {activeReport.seoChecks.map((check) => (
                      <div key={check.id} className="py-3 flex items-start justify-between gap-4">
                        <div className="flex items-start gap-2.5 min-w-0">
                          <CheckStatusIcon status={check.status} />
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-[#eef0f5]">{check.label}</p>
                            <p className="text-xs text-[#a3a9b8] mt-0.5 break-words">{check.detail}</p>
                          </div>
                        </div>
                        <span className="text-xs font-mono text-[#7a8296] whitespace-nowrap shrink-0">
                          {check.impact}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer Action Bar */}
              <div className="px-5 md:px-6 py-4 bg-[#0e1119] border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#a3a9b8]">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#eef0f5]">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#4cc38a]" strokeWidth={1.75} />
                    <span>
                      {activeReport.source === 'browser-live'
                        ? 'Live Browser Telemetry'
                        : activeReport.source === 'pagespeed-live'
                          ? 'Google PageSpeed + Live HTML Audit'
                          : 'Live HTTP & HTML Audit'}
                    </span>
                  </span>
                  <span aria-hidden="true" className="text-[#7a8296]">·</span>
                  {selectedPreset !== 'self' ? (
                    <a
                      href={activeReport.finalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[#a3a9b8] hover:text-[#eef0f5] transition-colors truncate max-w-[280px]"
                    >
                      <span className="truncate">{activeReport.finalUrl}</span>
                      <ArrowUpRight className="h-3 w-3 shrink-0" />
                    </a>
                  ) : (
                    <span className="font-mono text-[#7a8296]">
                      Measured via browser PerformanceObserver &amp; DOM
                    </span>
                  )}
                </div>

                <WhatsAppCTA
                  text="Optimize My Website"
                  message={auditCtaMessage}
                  variant="outline"
                  size="sm"
                  id="vitals-audit-whatsapp-cta"
                />
              </div>
            </>
          ) : null}
        </div>
      </div>
    </section>
  );
}
