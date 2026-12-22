import { compare } from "./src/lib/compare.js";
import { compileCss } from "./src/lib/compileCss.js";
import { unwrapHtml } from "./src/lib/html.js";
import { markdownIt } from "./src/lib/markdown.js";

export default function configureEleventy(eleventyConfig) {
  // TODO: Set default timezone when Eleventy 4 is out
  // https://github.com/11ty/buildawesome/issues/3668#issuecomment-6643969700

  eleventyConfig.setLibrary("md", markdownIt);

  // stops an initial "---" (<hr>) from misparsing as frontmatter
  eleventyConfig.setFrontMatterParsingOptions({
    delimiters: "~~~eleventy-no-frontmatter~~~",
  });

  eleventyConfig.addExtension("ultrahtml.js", {
    key: "11ty.js",
    compileOptions: {
      permalink: "raw",
    },
    compile() {
      return async function (data) {
        return unwrapHtml(await this.defaultRenderer(data));
      };
    },
  });
  eleventyConfig.addTemplateFormats(["ultrahtml.js"]);
  // eleventyConfig.addLayoutAlias("base", "base.ultrahtml.js");
  // eleventyConfig.addLayoutAlias("page", "page.ultrahtml.js");
  // eleventyConfig.addLayoutAlias("post", "post.ultrahtml.js");
  // eleventyConfig.addLayoutAlias("resume", "resume.ultrahtml.js");

  eleventyConfig.addExtension("lightning.css", {
    outputFileExtension: "css",
    compile: compileCss,
    // avoids stale CSS on watch rebuilds (imports aren't tracked as deps)
    compileOptions: { cache: false },
  });
  eleventyConfig.addTemplateFormats(["lightning.css"]);
  eleventyConfig.ignores.add("src/_css/**");
  eleventyConfig.addWatchTarget("./src/_css/");

  eleventyConfig.addPassthroughCopy({ "src/static": "/" });
  eleventyConfig.addPassthroughCopy("src/**/assets/**/*");

  // the server already binds all interfaces regardless; this only affects
  // whether the LAN URL gets printed at startup
  eleventyConfig.setServerOptions({ showAllHosts: true });

  eleventyConfig.addCollection("posts", (collectionApi) =>
    [
      ...collectionApi.getFilteredByTag("blog"),
      ...collectionApi.getFilteredByTag("toybox"),
    ].sort((a, b) => -compare(a.date, b.date)),
  );

  return {
    markdownTemplateEngine: false,
    htmlTemplateEngine: false,
    dir: {
      input: "src",
      output: "dist",
    },
  };
}
