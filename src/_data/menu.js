import { icons } from "../lib/icons.js";

/**
 * @param {string} title
 * @param {string} url
 * @param {SafeHtml} icon
 */
function item(title, url, icon) {
  return { title, url, icon };
}

export const groups = [
  [
    item("Home", "/", icons.navHome),

    item("Blog", "/blog/", icons.navBlog),
    item("Art", "/art/", icons.navArt),
    item("Projects", "/projects/", icons.navProjects),

    item("About", "/about/", icons.navAbout),
    item("Shrines", "/shrines/", icons.navShrines),
    item("Extras", "/extras/", icons.navExtras),
  ],
];
