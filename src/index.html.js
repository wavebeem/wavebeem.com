import { html, unsafeHtml } from "./lib/html.js";
import { renderMarkdownInline } from "./lib/markdown.js";

export const data = {
  layout: "base",
  title: "wavebeem",
  description:
    "The website of Sage! Web developer, video game lover, and CEO of the color green.",
  eleventyExcludeFromCollections: true,
};

export function render(data) {
  const posts = data.collections.posts
    .filter((entry) => !entry.data.tags.includes("skip-home"))
    .slice(0, 3)
    .map((entry) => ({
      title: entry.data.title,
      description: entry.data.description,
      url: entry.url,
    }));

  return html`
    <article class="page">
      <header>
        <picture class="avatar-wrapper">
          <div class="avatar-blend"></div>
          <img
            class="avatar"
            alt=""
            src="/photo.webp"
            width="350"
            height="350"
          />
        </picture>

        <h1>Hello!</h1>

        <p>
          I'm <a href="/bio/">Sage</a> <small>(they/them)</small> a.k.a
          <em>wavebeem</em>. I'm a video game obsessed web developer and CEO of
          the color green.
        </p>

        <!-- Bring this back if right-heavy content returns -->
        <!-- <div class="clearfix"></div> -->
      </header>

      <section class="page-body">
        <h2>Open to work</h2>

        <p>
          I would love to be the next <em>Frontend Engineer</em> working on your
          <em>Design System</em> or <em>Frontend Platform</em>. I have
          <strong>14 years of experience</strong>, and I'm seeking remote/hybrid
          roles out of Portland, Oregon.
          <a href="/contact/">Let's get in touch</a>.
        </p>

        <p>
          <a class="button" href="/resume/">View resume &rarr;</a>
        </p>

        <h2>Recent posts</h2>

        ${posts.map(
          (post) => html`
            <a class="infobox" href="${post.url}">
              <div class="heading">${post.title}</div>
              <div class="description">
                ${unsafeHtml(renderMarkdownInline(post.description))}
              </div>
            </a>
          `,
        )}

        <p>
          <a class="button" href="/blog/">More blog posts &rarr;</a>
        </p>

        <h2>Featured projects</h2>

        <figure data-size="large">
          <img
            data-border
            loading="eager"
            src="/projects/assets/pkmn.webp"
            alt=""
            width="1680"
            height="1050"
          />
          <figcaption>
            <div>
              <strong>
                <a href="https://www.pkmn.help">
                  PKMN.help &ndash; Pokémon Type Calculator
                </a>
              </strong>
            </div>
            <div>
              A Pokémon web app with
              <a href="https://plausible.io/pkmn.help?period=12mo"
                >nearly 5 million visits a year</a
              >.
            </div>
          </figcaption>
        </figure>

        <figure data-size="large">
          <img
            data-border
            loading="eager"
            src="/projects/assets/candy.webp"
            alt=""
            width="1280"
            height="1024"
          />
          <figcaption>
            <div>
              <strong>
                <a href="https://candy.wavebeem.com">CANDY.CSS</a>
              </strong>
            </div>
            <div>Web 2.0 charm, modern CSS. Buttons you'll want to click.</div>
          </figcaption>
        </figure>

        <figure data-size="large">
          <img
            data-border
            loading="lazy"
            src="/projects/assets/jpeg.webp"
            alt=""
            width="1024"
            height="1833"
          />
          <figcaption>
            <div>
              <strong>
                <a href="https://jpeg.wavebeem.com/">THE JPEG ZONE</a>
              </strong>
            </div>
            <div>
              Create <q>deep fried</q> images using extreme JPEG compression.
            </div>
          </figcaption>
        </figure>

        <figure data-size="large">
          <img
            loading="lazy"
            src="/projects/assets/color-combos.webp"
            alt=""
            width="1280"
            height="1024"
          />
          <figcaption>
            <div>
              <strong>
                <a href="https://color-combos.wavebeem.com">Color Combos</a>
              </strong>
            </div>
            <div>
              A simple but powerful color contrast checker, with support for
              modern CSS color syntax and alpha channel.
            </div>
          </figcaption>
        </figure>

        <p>
          <a class="button" href="/projects/">More projects &rarr;</a>
        </p>

        <h2>Featured art</h2>

        <div class="photo-grid paragraph">
          <figure>
            <img
              src="/art/assets/2025-04-13-dedenne.webp"
              alt="Dedenne"
              width="2048"
              height="2048"
            />
          </figure>
          <figure>
            <img
              src="/art/assets/2020-06-14-teeny-sanguini.webp"
              alt="Teeny Sanguini"
              width="1280"
              height="1280"
            />
          </figure>
          <figure>
            <img
              src="/art/assets/2024-04-02-orc-awooga.webp"
              alt="Orc Awooga"
              width="1280"
              height="1280"
            />
          </figure>
          <figure>
            <img
              src="/art/assets/2024-06-28-elephant.webp"
              alt="Elephant"
              width="800"
              height="800"
            />
          </figure>
        </div>

        <p>
          <a class="button" href="/art/">More art &rarr;</a>
        </p>
      </section>
    </article>
  `;
}
