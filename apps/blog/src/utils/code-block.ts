// Code blocks in posts (docs/design-system/components.md#postlayout): the
// Shiki theme built from the code tokens, and a transformer that wraps each
// block in a <figure> with a caption row (file name, language). The copy
// button is added by the CodeCopy script, since it only works with JS.
//
// The theme colors are CSS custom properties, so the syntax colors stay in
// tokens.css (colors.md#code-blocks) and are never copied here.
import type { Element, ElementContent } from "hast";
import { bundledLanguagesInfo, type ShikiTransformer, type ThemeRegistration } from "shiki";

export const codeTheme: ThemeRegistration = {
  name: "paper-code",
  type: "dark",
  colors: {
    "editor.background": "var(--color-code-bg)",
    "editor.foreground": "var(--color-code-text)",
  },
  tokenColors: [
    {
      scope: ["comment", "punctuation.definition.comment"],
      settings: { foreground: "var(--color-code-muted)" },
    },
    {
      scope: [
        "keyword",
        "storage",
        "constant.language",
        "variable.language",
        "keyword.operator.new",
        "keyword.operator.expression",
      ],
      settings: { foreground: "var(--color-code-keyword)" },
    },
    // Symbols (=, =>, +) stay in the text color; only words are keywords
    {
      scope: ["keyword.operator"],
      settings: { foreground: "var(--color-code-text)" },
    },
    {
      scope: ["string", "punctuation.definition.string"],
      settings: { foreground: "var(--color-code-string)" },
    },
  ],
};

// "ts" → "TypeScript"; plain text and unknown languages get no label
function languageName(lang: string): string | undefined {
  if (["text", "txt", "plaintext", "plain"].includes(lang)) return undefined;
  const info = bundledLanguagesInfo.find(
    ({ id, aliases }) => id === lang || aliases?.includes(lang),
  );
  return info?.name ?? lang;
}

function span(className: string, text: string): Element {
  return {
    type: "element",
    tagName: "span",
    properties: { className: [className] },
    children: [{ type: "text", value: text }],
  };
}

// ```ts title="vitest.config.ts" → the file name in the caption
export const codeBlock: ShikiTransformer = {
  name: "code-block",
  root(root) {
    const pre = root.children[0] as Element;
    const title = /title="([^"]+)"/.exec(this.options.meta?.__raw ?? "")?.[1];
    const language = languageName(this.options.lang);
    const caption: ElementContent[] = [];
    if (title) caption.push(span("file", title));
    if (language) caption.push(span("lang", language));
    root.children = [
      {
        type: "element",
        tagName: "figure",
        properties: { className: ["code-block"] },
        // No caption without a file name or language (plain text); the
        // CodeCopy script adds one for its button
        children: caption.length
          ? [{ type: "element", tagName: "figcaption", properties: {}, children: caption }, pre]
          : [pre],
      },
    ];
  },
};
