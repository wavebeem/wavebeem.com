import { html, unsafeHtml } from "../lib/html.js";

export const data = {
  layout: "base",
};

export function render(data) {
  return html`
    <article class="page">
      <header class="page-header">
        <h1>${data.title}</h1>
      </header>
      <section class="page-body">${unsafeHtml(data.content)}</section>
    </article>
  `.html;
}
