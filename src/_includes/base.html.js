import { html, unsafeHtml } from "../lib/html.js";
import { dataUri } from "../lib/dataUri.js";
import { rawSvg } from "../lib/rawSvg.js";
import { header } from "../templates/header.js";
import { sidebar } from "../templates/sidebar.js";
import { footer } from "../templates/footer.js";

export function render(data) {
  const maskWavyH = dataUri("image/svg+xml", rawSvg("divider-wavy-h"));
  const maskWavyV = dataUri("image/svg+xml", rawSvg("divider-wavy-v"));
  const maskChevronDown = dataUri("image/svg+xml", rawSvg("chevron-down"));

  return html`<!doctype html>
    <html lang="en-US">
      <head>
        <meta charset="UTF-8" />
        <meta name="color-scheme" content="light dark" />
        <style>
          :root {
            --mask-wavy-h: ${maskWavyH};
            --mask-wavy-v: ${maskWavyV};
            --mask-chevron-down: ${maskChevronDown};
          }
        </style>
        <script src="/theme-init.js"></script>
        <link rel="stylesheet" href="/base.css" media="not print" />
        <link rel="me" href="https://cathode.church/@wavebeem" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />
        <!-- Keep in sync with --md-primary in md-tokens.css. -->
        <meta
          name="theme-color"
          content="#ffffff"
          media="(prefers-color-scheme: light)"
        />
        <meta
          name="theme-color"
          content="#0a1009"
          media="(prefers-color-scheme: dark)"
        />
        <link
          rel="icon"
          href="${data.hashes.faviconSvg}"
          type="image/svg+xml"
        />
        <link rel="icon" sizes="32x32" href="${data.hashes.faviconPng}" />
        <link
          rel="alternate"
          type="application/atom+xml"
          href="/feed.xml"
          title="Subscribe to wavebeem.com"
        />
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href="/fonts/PPMori-Regular.woff2"
          crossorigin="anonymous"
        />
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href="/fonts/PPMori-Semibold.woff2"
          crossorigin="anonymous"
        />
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href="/fonts/BigShoulders-SemiBold.woff2"
          crossorigin="anonymous"
        />
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href="/fonts/ShantellSans-Italic-400.woff2"
          crossorigin="anonymous"
        />
        <meta property="og:title" content="${data.title}" />
        <meta property="og:description" content="${data.description}" />
        <meta property="og:type" content="website" />
        <meta name="description" content="${data.description}" />
        <title>${data.title}</title>
        <meta name="author" content="wavebeem" />
        <meta
          name="generator"
          content="Eleventy v${process.env.ELEVENTY_VERSION}"
        />
        <script
          defer
          data-domain="wavebeem.com"
          data-api="/p/api/event"
          src="/p/js/script.js"
        ></script>
        <script type="module" src="/global.mjs"></script>
      </head>
      <body>
        <a href="#main" class="skip-link">Skip to main content</a>
        ${header(data)}
        <div class="page-shell">
          ${sidebar(data)}
          <div class="content">
            <main class="main" id="main">${unsafeHtml(data.content)}</main>
            ${footer(data)}
          </div>
        </div>
      </body>
    </html>`;
}
