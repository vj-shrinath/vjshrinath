// This is an empty service worker to prevent Next.js from routing the /sw.js request to the dynamic /[slug] page and crashing the development server in SSG mode.
self.addEventListener('install', () => {
  self.skipWaiting();
});
