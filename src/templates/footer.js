import { html } from "../lib/html.js";

export function footer(data) {
  return html`
    <footer class="footer" id="footer">
      <div class="divider-wavy"></div>
      <nav class="footer-menu" aria-label="Footer">
        ${data.menu.groups.map(
          (group) => html`
            <ul>
              ${group.map(
                (item) => html`
                  <li>
                    <a href="${item.url}">${item.icon} ${item.title}</a>
                  </li>
                `,
              )}
            </ul>
          `,
        )}
      </nav>
      <div>
        <small>
          &copy;
          ${data.site.foundedYear}&ndash;${data.site.buildDate.getFullYear()}
          ${data.site.name}
        </small>
      </div>
    </footer>
  `;
}
