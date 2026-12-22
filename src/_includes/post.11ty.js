import { formatDate } from "../lib/formatDate.js";
import { html, unsafeHtml } from "../lib/html.js";
import { renderMarkdownInline } from "../lib/markdown.js";

export const data = {
  layout: "base",
};

export function render(data) {
  return html`
    <article class="page post">
      <header class="page-header">
        <h1>${data.title}</h1>
        ${
          data.page.date
            ? html`
                <small>
                  <time datetime="${formatDate(data.page.date, "iso8601")}"
                    >${formatDate(data.page.date, "date")}</time
                  >
                </small>
              `
            : ""
        }
      </header>

      ${
        data.draft
          ? html`
              <section class="page-body">
                <p class="card">
                  <strong
                    >This post isn't finished yet. Please don't share
                    it.</strong
                  >
                </p>
              </section>
            `
          : ""
      }

      <section class="page-body">
        ${
          data.description
            ? html`<p class="post-description">
                ${unsafeHtml(renderMarkdownInline(data.description))}
              </p>`
            : ""
        }
        ${unsafeHtml(data.content)}
      </section>

      <footer class="page-footer">
        <div class="page-footer--congrats">
          Thanks for reading <span aria-hidden="true">:-)</span>
          <br />
        </div>
        <ul class="inline-menu">
          <li><a href="/contact/">Comment</a></li>
          <li><a href="/subscribe/">Subscribe</a></li>
        </ul>
      </footer>
    </article>
  `.html;
}
