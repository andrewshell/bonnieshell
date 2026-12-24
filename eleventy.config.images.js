const fs = require("fs/promises");
const path = require("path");
const eleventyImage = require("@11ty/eleventy-img");

// Outside of the output, so that a build that starts with an empty output need not resize again.
const IMAGE_CACHE = ".cache/img";

module.exports = eleventyConfig => {
  function relativeToPublicPath(relativeFilePath) {
    return path.resolve(__dirname, `./${relativeFilePath}`);
  }

  // Eleventy Image shortcode
  // https://www.11ty.dev/docs/plugins/image/
  eleventyConfig.addAsyncShortcode("image", async function imageShortcode(src, alt, widths, sizes) {
    // Full list of formats here: https://www.11ty.dev/docs/plugins/image/#output-formats
    // Warning: Avif can be resource-intensive so take care!
    let formats = ["avif", "webp", "auto"];
    let file = relativeToPublicPath(src);

    if (!Array.isArray(widths)) {
      widths = [parseInt(widths)]
    }

    let metadata = await eleventyImage(file, {
      widths: widths || ["auto"],
      formats,
      outputDir: IMAGE_CACHE,
      urlPath: "/img/",
    });

    // TODO loading=eager and fetchpriority=high
    let imageAttributes = {
      alt,
      sizes,
      itemprop: "contentUrl",
      loading: "lazy",
      decoding: "async",
    };

    let options = {
      pictureAttributes: {
        itemscope: true,
        itemtype: "http://schema.org/ImageObject"
      },
    };

    return eleventyImage.generateHTML(metadata, imageAttributes, options);
  });

  // A passthrough copy could run before the images are there.
  eleventyConfig.on("eleventy.after", async ({ dir }) => {
    await fs.mkdir(IMAGE_CACHE, { recursive: true });
    await fs.cp(IMAGE_CACHE, path.join(dir.output, "img"), { recursive: true });
  });
};
