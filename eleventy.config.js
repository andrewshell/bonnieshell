const pluginImages = require("./eleventy.config.images.js");
const pictureSizes = require("./eleventy.config.picture-size.js");

module.exports = function(eleventyConfig) {
    eleventyConfig.addPassthroughCopy("assets");
    eleventyConfig.addPlugin(pluginImages);

    // Curly quotes only: the other replacements would change what Bonnie wrote.
    eleventyConfig.amendLibrary("md", (md) => md.set({ typographer: true }).disable("replacements"));
    eleventyConfig.amendLibrary("md", pictureSizes);
    eleventyConfig.addFilter("curlyApostrophes", (text) => text.replaceAll("'", "’"));
};
