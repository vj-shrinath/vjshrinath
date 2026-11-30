export type MetricStatus = 'good' | 'needs-improvement' | 'poor' | 'measuring';

export interface CoreVitalMetric {
  id: 'lcp' | 'cls' | 'fcp' | 'ttfb' | 'inp';
  label: string;
  shortLabel: string;
  valueDisplay: string;
  numericValue: number | null;
  targetDisplay: string;
  status: MetricStatus;
  progressPercent: number;
  description: string;
}

export interface AuditCheck {
  id: string;
  category: 'speed' | 'seo';
  label: string;
  status: 'pass' | 'warn' | 'fail';
  detail: string;
  impact: 'Core Web Vitals' | 'Search Ranking' | 'Crawl & Social' | 'Security';
}

export interface VitalsAuditReport {
  source: 'browser-live' | 'server-audit' | 'pagespeed-live';
  url: string;
  finalUrl: string;
  strategy: 'mobile' | 'desktop';
  analyzedAt: string;
  httpStatus: number;
  isHttps: boolean;
  ttfbMs: number;
  downloadMs: number;
  htmlBytes: number;
  compression: string;
  cacheControl: string | null;
  lighthouseScores?: {
    performance: number | null;
    seo: number | null;
    accessibility: number | null;
    bestPractices: number | null;
  };
  coreVitals: CoreVitalMetric[];
  speedChecks: AuditCheck[];
  seoChecks: AuditCheck[];
  seoScore: number;
  speedScore: number;
  summary: {
    title: string | null;
    descriptionLength: number;
    h1Count: number;
    jsonLdSchemas: string[];
    imageCount: number;
    imagesMissingAlt: number;
    blockingHeadScripts: number;
  };
}
