import { Picture, r, rect } from "./kit.mjs";

/** The headline as the change it is: one line out, one line in. It is typed once, then stays. */
export function hero(theme, wide) {
  const W = wide ? 846 : 340;
  const size = wide ? 50 : 22;
  const gutter = wide ? 58 : 26;
  const [head, hunk, line, tall] = wide ? [44, 38, 82, 76] : [38, 48, 46, 46];
  const H = head + hunk + tall + line * 2 + (wide ? 14 : 10);
  const p = new Picture(W, H, theme, "Aryan B V, AI engineer in Bengaluru, founder of Prevyl. I turn business problems into production software.");
  const { c } = p;
  const step = size * 0.6;
  const left = gutter + (wide ? 22 : 9);
  const type = (from) => ({ each: (i) => ` class="k" style="animation-delay:${r(from + i * 0.045)}s"` });
  const row = (y, h, sign, words, from, tone) => {
    const [fg, bg, word] = tone;
    const base = y + h / 2 + size * 0.335;
    const start = left + step * 2;
    const box = sign ? `<g class="mark" style="animation-delay:${from + words.length * 0.045 + 0.15}s">${rect(start - size * 0.08, y + h / 2 - size * 0.62, words.length * step + size * 0.16, size * 1.22, word, `rx="${size * 0.12}"`)}</g>` : "";
    return (sign ? `<g class="row" style="animation-delay:${r(from - 0.15)}s">${rect(0, y, W, h, bg)}</g>` : "") + box
      + (sign ? p.text("m7", size, left, base, sign, fg, { each: () => ` class="k" style="animation-delay:${r(from - 0.1)}s"` }) : "") + p.text("m7", size, start, base, words, c.fg, sign ? type(from) : {});
  };
  const number = (y, h, words) => p.text("m4", wide ? 13 : 10.5, gutter - (wide ? 16 : 9), y + h / 2 + 4.5, words, c.soft, { anchor: "end" });
  const y0 = head + hunk;
  const y1 = y0 + tall;
  const y2 = y1 + line;
  const small = wide ? 14 : 12;
  const squares = [c.add, c.add, c.add, c.del, c.del].map((f, i) => rect(W - (wide ? 24 : 16) - (5 - i) * 11, head / 2 - 4.5, 9, 9, f, 'rx="1.5"')).join("");
  const about = wide ? ["@@ AI engineer in Bengaluru, founder of Prevyl @@"] : ["@@ AI engineer in Bengaluru,", "   founder of Prevyl @@"];
  const end = 0.6 + 17 * 0.045;
  const add = end + 0.75;
  const last = add + 20 * 0.045;
  const body = [
    rect(0, 0, W, H, c.bg), rect(0, 0, W, head, c.panel), rect(0, head - 1, W, 1, c.line),
    p.text("m7", small, wide ? 22 : 14, head / 2 + small * 0.35, "Aryan B V", c.fg),
    p.text("m4", small - 1, W - (wide ? 90 : 80), head / 2 + small * 0.33, "−1", c.del, { anchor: "end" }), p.text("m4", small - 1, W - (wide ? 114 : 100), head / 2 + small * 0.33, "+1", c.add, { anchor: "end" }), squares,
    rect(0, head, W, hunk, c.hunk), ...about.map((t, i) => p.text("m4", small - (wide ? 0 : 0.5), left, head + (wide ? hunk / 2 + 5 : 20 + i * 17), t, c.hunkFg)),
    number(y0, tall, "1"), row(y0, tall, "", "I turn", 0, []),
    row(y1, line, "−", "business problems", 0.6, [c.del, c.delBg, c.delWord]), number(y1, line, "2"),
    row(y2, line, "+", "production software", add, [c.add, c.addBg, c.addWord]), number(y2, line, "2"),
    `<g class="cursor" style="animation-delay:${r(add - 0.1)}s,${r(last + 0.1)}s">${rect(left + step * 2, y2 + line / 2 - size * 0.56, wide ? 5 : 3, size * 1.1, c.amber)}</g>`,
  ].join("");
  return p.svg(body, `
    .k{animation:show .01s both}.row{animation:show .25s ease-out both}.mark{animation:show .35s ease-out both}
    @keyframes show{from{opacity:0}}
    .cursor{animation:go ${r(last - add + 0.1)}s steps(20) both,blink 1.1s steps(1) infinite}
    @keyframes go{0%{opacity:0;transform:none}1%{opacity:1}to{opacity:1;transform:translateX(${r(20 * step - step * 0.75)}px)}}
    @keyframes blink{50%{opacity:0}}
    @media (prefers-reduced-motion:reduce){.k,.row,.mark{animation:none}.cursor{animation:none;transform:translateX(${r(19.25 * step)}px)}}`);
}
