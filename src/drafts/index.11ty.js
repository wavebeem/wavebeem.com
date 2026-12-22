import { html } from "../lib/html.js";

export const data = {
  layout: "page",
  title: "Drafts",
  eleventyExcludeFromCollections: true,
};

export function render(data) {
  const posts = data.collections.drafts.map((entry) => ({
    title: entry.data.title ?? entry.fileSlug,
    url: entry.url,
  }));

  return html`
    <p>These posts aren't finished yet! Please don't share them.</p>

    <section class="menu">
      ${posts.map((post) => html`<a href="${post.url}">${post.title}</a>`)}
    </section>
  `.html;
}
