// Colours, letters and small shapes for the pictures of this profile. No packages: node tools/draw.mjs
import { readFileSync } from "node:fs";

// The outlines are of Geist and Geist Mono. Copyright 2024 The Geist Project Authors (https://github.com/vercel/geist-font.git).
// SIL Open Font License 1.1, https://openfontlicense.org
const FACES = JSON.parse(readFileSync(new URL("./glyphs.json", import.meta.url), "utf8"));

/** GitHub's own colours, dark and light, and one of mine. */
export const THEMES = {
  dark: { bg: "#0d1117", panel: "#151b23", line: "#3d444d", fg: "#f0f6fc", soft: "#9198a1", faint: "#262c36", add: "#3fb950", addBg: "#12261e", addWord: "#1f5a32", del: "#f85149", delBg: "#25171c", delWord: "#6b2b2c", hunk: "#121d2f", hunkFg: "#79c0ff", amber: "#f5a623", paper: "#efe6d6", ink: "#23201b", shade: "#000" },
  light: { bg: "#ffffff", panel: "#f6f8fa", line: "#d1d9e0", fg: "#1f2328", soft: "#59636e", faint: "#e6eaef", add: "#1a7f37", addBg: "#dafbe1", addWord: "#aceebb", del: "#cf222e", delBg: "#ffebe9", delWord: "#ffcecb", hunk: "#ddf4ff", hunkFg: "#0969da", amber: "#e08a00", paper: "#fffdf8", ink: "#23201b", shade: "#57606a" },
};

/** One picture. It knows its colours, collects the letters it uses once each, and wraps itself up. */
export class Picture {
  used = new Map();
  constructor(w, h, theme, label) {
    Object.assign(this, { w, h, c: THEMES[theme], label });
  }
  /** Words as outlines: x is the left end (or `end`, or `middle`), y the baseline. `each` may add attributes to letter i. */
  text(face, size, x, y, words, fill, { anchor = "start", spacing = 0, each } = {}) {
    const k = size / 1000;
    const wide = Picture.width(face, size, words, spacing);
    let at = (anchor === "end" ? x - wide : anchor === "middle" ? x - wide / 2 : x) / k;
    const out = [];
    [...words].forEach((ch, i) => {
      const glyph = FACES[face][ch];
      if (!glyph) throw new Error(`no outline for ${ch} in ${face}`);
      if (glyph[1]) {
        const id = `${face}${ch.codePointAt(0).toString(36)}`;
        this.used.set(id, glyph[1]);
        out.push(`<use href="#${id}" x="${Math.round(at)}"${each ? each(i) : ""}/>`);
      }
      at += glyph[0] + spacing / k;
    });
    return `<g transform="translate(0 ${r(y)}) scale(${k})" fill="${fill}">${out.join("")}</g>`;
  }
  static width(face, size, words, spacing = 0) {
    return [...words].reduce((sum, ch) => sum + (FACES[face][ch]?.[0] ?? 0) * (size / 1000) + spacing, -spacing);
  }
  svg(body, style = "") {
    const letters = [...this.used].map(([id, d]) => `<path id="${id}" d="${d}"/>`).join("");
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${this.w} ${this.h}" width="${this.w}" height="${this.h}" role="img" aria-label="${this.label}"><style>${style.replace(/\s*\n\s*/g, "")}</style><defs>${letters}<clipPath id="frame"><rect width="${this.w}" height="${this.h}" rx="10"/></clipPath></defs><g clip-path="url(#frame)">${body}</g><rect x=".5" y=".5" width="${this.w - 1}" height="${this.h - 1}" rx="9.5" fill="none" stroke="${this.c.line}"/></svg>`;
  }
}

export const r = (v) => Math.round(v * 100) / 100;
export const rect = (x, y, w, h, fill, more = "") => `<rect x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}" fill="${fill}"${more && " " + more}/>`;
export const path = (d, stroke, width = 1.5, more = "") => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"${more && " " + more}/>`;
/** Breaks words into lines of at most `most` letters. */
export function wrap(words, most) {
  const lines = [""];
  for (const word of words.split(" ")) {
    const last = lines.at(-1);
    if (last && (last + " " + word).length > most) lines.push(word);
    else lines[lines.length - 1] = last ? `${last} ${word}` : word;
  }
  return lines;
}
/** The same numbers each time, so that a picture only changes when what it shows does. */
export function dice(seed) {
  let s = seed >>> 0;
  return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296);
}
