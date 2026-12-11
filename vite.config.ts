import { existsSync } from 'node:fs';
import { defineConfig, type Connect } from 'vite';
import { fileURLToPath } from 'node:url';

const serviceSlugs = ['mri', 'ct-scan', 'ultrasound', 'x-ray', 'lab-tests', 'health-screenings'];
const marketingSlugs = ['about', 'blog', 'for-clinicians', 'for-providers', 'help-centre', 'privacy', 'terms'];
const signInPaths = ['sign-in', 'sign-in/clinician', 'sign-in/provider'];

// Serve the same directory-style URLs locally that static hosting serves in production.
const serveHandoffPages: Connect.NextHandleFunction = (request, _response, next) => {
  const [pathname, query] = (request.url ?? '').split('?');
  if (/^\/(?:[a-z0-9-]+\/)*[a-z0-9-]+\/?$/.test(pathname)) {
    const indexPath = pathname.replace(/\/$/, '') + '/index.html';
    if (existsSync(new URL(`./public${indexPath}`, import.meta.url)) || existsSync(new URL(`.${indexPath}`, import.meta.url))) {
      request.url = indexPath + (query ? `?${query}` : '');
    }
  }
  next();
};

export default defineConfig({
  build: {
    rollupOptions: {
      input: [
        'index.html',
        ...serviceSlugs.map((slug) => `services/${slug}/index.html`),
        ...marketingSlugs.map((slug) => `${slug}/index.html`),
        ...signInPaths.map((path) => `${path}/index.html`),
      ]
        .map((file) => fileURLToPath(new URL(file, import.meta.url))),
    },
  },
  plugins: [{
    name: 'resq-handoff-pages',
    configureServer(server) {
      server.middlewares.use(serveHandoffPages);
    },
    configurePreviewServer(server) {
      server.middlewares.use(serveHandoffPages);
    },
  }],
});
