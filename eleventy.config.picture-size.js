/** The size at the end of a picture's description, as Obsidian writes it. */
const PICTURE_SIZE = /\|([1-9]\d{0,3})(?:x([1-9]\d{0,3}))?$/;

/**
 * `![Description|300](…)` as a picture 300 pixels wide, and `![Description|300x200](…)` as one that
 * also has that shape. The editor of SiteWomp writes them, and 11ty-mdweb reads them the same way.
 */
module.exports = md => {
  md.core.ruler.after("inline", "picture_sizes", state => {
    for (const token of state.tokens.flatMap(({ children }) => children ?? [])) {
      if (token.type !== "image") continue;
      const words = token.children.at(-1);
      const size = words?.type === "text" ? PICTURE_SIZE.exec(words.content) : null;
      // markdown-it leaves escaped characters and entities out of a description otherwise.
      for (const child of token.children) if (child.type === "text_special") child.type = "text";
      if (size === null) continue;
      const [written, width, height] = size;
      words.content = words.content.slice(0, -written.length);
      token.attrSet("width", width);
      if (height === undefined) continue;
      token.attrSet("height", height);
      // The style sheet gives pictures `height: auto`, so that they fit on a phone.
      token.attrSet("style", `aspect-ratio:${width}/${height}`);
    }
  });
};
