import { defineConfig } from 'vite';

export default defineConfig({
  root: 'src',
  base: '/GraphvizJS/editor/',
  publicDir: '../web',
  build: { outDir: '../site/editor', emptyOutDir: true },
  plugins: [
    {
      name: 'editor-html',
      transformIndexHtml(html) {
        // Only the browser runs Graphviz in the renderer. Keep the desktop CSP unchanged.
        return html
          .replace(/<!--\s*CSP:[\s\S]*?-->/, '')
          .replace("script-src 'self';", "script-src 'self' 'wasm-unsafe-eval';")
          .replace(
            '<title>GraphvizJS Desktop</title>',
            `<title>GraphvizJS Editor</title>
    <meta name="theme-color" content="#111827">
    <link rel="manifest" href="./manifest.webmanifest">
    <link rel="icon" href="./icon-192.png">
    <link rel="apple-touch-icon" href="./icon-192.png">
    <script defer src="./register.js"></script>`
          );
      },
    },
  ],
});
