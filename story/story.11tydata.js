function storyAfter(sections, slug) {
  const stories = sections.flatMap((section) => section.stories);
  const index = stories.findIndex((story) => story.slug === slug);
  return index === -1 ? undefined : stories[index + 1];
}

module.exports = {
  layout: 'story.njk',
  eleventyComputed: {
    next: (data) => storyAfter(data.sections, data.page.fileSlug),
  },
};
