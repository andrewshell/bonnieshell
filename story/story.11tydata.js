function placeOf(sections, slug) {
  const stories = sections.flatMap((section) => section.stories);
  const index = stories.findIndex((story) => story.slug === slug);
  if (index === -1) return undefined;
  return {
    section: sections.find((section) => section.stories.includes(stories[index])).title,
    number: index + 1,
    total: stories.length,
    previous: stories[index - 1],
    next: stories[index + 1],
  };
}

module.exports = {
  layout: 'story.njk',
  eleventyComputed: {
    place: (data) => placeOf(data.sections, data.page.fileSlug),
  },
};
