const pluginImages = require("./eleventy.config.images.js");

module.exports = function(eleventyConfig) {
    eleventyConfig.addPassthroughCopy("assets");
    eleventyConfig.addPlugin(pluginImages);

    // Curly quotes only: the other replacements would change what Bonnie wrote.
    eleventyConfig.amendLibrary("md", (md) => md.set({ typographer: true }).disable("replacements"));
    eleventyConfig.addFilter("curlyApostrophes", (text) => text.replaceAll("'", "’"));
};
