import { Picture, dice, path, r, rect, wrap } from "./kit.mjs";

/**
 * Each project as a change: what it takes away and what it puts there. `now` is where it stands today, and the light is only
 * on for what people can use. The words are those of aryanbv.com, checked against each project on 30 December 2026.
 `phone` has shorter words where the long ones would not fit on a line; a bar marks where a line ends.
 */
export const CARDS = [
  { id: "ajsp-manager", title: "AJSP Manager", now: "in daily use", lit: true, minus: "15 years of Excel files that broke as they grew", plus: "one app, on the two phones behind the counter", phone: { minus: "15 years of Excel that kept breaking", plus: "one app, on two phones at the counter" }, scene: shop },
  { id: "prevyl", title: "Prevyl", now: "my company, just begun", lit: true, minus: "the paperwork between a maker and a buyer abroad", plus: "", phone: { minus: "the paperwork from maker to buyer" }, scene: border },
  { id: "hs-code-classifier", title: "HS Code Classifier", now: "offline while I improve it", lit: false, minus: "12,460 export codes to search by hand", plus: "one code, with the rule behind it quoted", phone: { now: "offline for now", plus: "one code, with its rule quoted" }, scene: codes },
  { id: "pdf-tools", title: "PDF tools", now: "on PyPI and npm", lit: true, minus: "a white box painted over the old words", plus: "the words themselves, changed inside the file", phone: { plus: "the words, changed inside the file" }, scene: page },
  { id: "lumina-crafts", title: "Lumina Crafts", now: "built, not open yet", lit: false, minus: "", plus: "a candle shop, from the shelf to the checkout,|waiting for its owner to open it", phone: { plus: "a candle shop, from shelf to checkout,|waiting for its owner to open it" }, scene: candles },
  { id: "smart-med", title: "SMART_MED", now: "prototype", lit: false, minus: "a prescription nobody at home can read", plus: "the names of the medicines, from one photo", phone: { plus: "the medicine names, from one photo" }, scene: slip },
];

const SCENE = 122;

/** The whole card. `b` in a scene is how things were, `a` how they are; they take turns every ten seconds. */
export function card(given, theme, wide) {
  const one = wide ? given : { ...given, ...given.phone };
  const W = wide ? 420 : 340; // two and the space between them fill the README on a laptop
  const size = 12.5;
  const most = Math.floor((W - 44) / (size * 0.6));
  const rows = [];
  const cut = (words) => words.split("|").flatMap((part) => wrap(part, most));
  if (one.minus) cut(one.minus).forEach((t, i) => rows.push(["−", i === 0, t]));
  if (one.plus) cut(one.plus).forEach((t, i) => rows.push(["+", i === 0, t]));
  else rows.push(["+", true, "still writing this line"]);
  if (rows.length !== 2) throw new Error(`${one.id}: ${rows.length} lines, and the cards beside it have two`);
  const head = 36;
  const each = 25;
  const H = head + SCENE + 2 * each + 13;
  const p = new Picture(W, H, theme, `${given.title}, ${given.now}. ${given.minus ? `Before: ${given.minus}. ` : ""}Now: ${given.plus.replace("|", " ") || "still writing this line"}.`);
  const { c } = p;
  const from = head + SCENE + 6;
  const state = Picture.width("m4", 11, one.now);
  const body = [
    rect(0, 0, W, H, c.bg), rect(0, 0, W, head, c.panel), rect(0, head - 1, W, 1, c.line),
    p.text("m7", 13.5, 14, 23, one.title, c.fg), p.text("m4", 11, W - 14, 22.5, one.now, one.lit ? c.fg : c.soft, { anchor: "end" }),
    `<circle cx="${r(W - 14 - state - 10)}" cy="18.5" r="3.5" ${one.lit ? `fill="${c.amber}"` : `fill="none" stroke="${c.soft}" stroke-width="1.4"`}/>`,
    `<g transform="translate(0 ${head})">${one.scene(p, W, SCENE)}</g>`,
  ];
  // The last line keeps its colour to the edge of the card.
  rows.forEach(([sign, first, words], i) => {
    const add = sign === "+";
    const y = from + i * each;
    body.push(rect(0, y, W, each + (i === rows.length - 1 ? H : 0), add ? c.addBg : c.delBg));
  });
  rows.forEach(([sign, first, words], i) => {
    const add = sign === "+";
    const y = from + i * each + each / 2 + size * 0.34;
    if (first) body.push(p.text("m7", size, 14, y, sign, add ? c.add : c.del));
    body.push(p.text("m4", size, 32, y, words, add && !one.plus ? c.soft : c.fg));
    if (add && !one.plus) body.push(rect(32 + words.length * size * 0.6 + 4, y - 11, 2.2, 14, c.amber, 'class="cursor"'));
  });
  return p.svg(body.join(""), STYLE);
}

const STYLE = `
.b,.a,.go,.slow{animation:10s infinite both}
.b{animation-name:b;transform-box:fill-box;transform-origin:center}.a{animation-name:a;transform-box:fill-box;transform-origin:center}
@keyframes b{0%,30%{opacity:1;transform:none}38%,95%{opacity:0;transform:scale(.72)}to{opacity:1;transform:none}}
@keyframes a{0%,32%{opacity:0;transform:scale(.8)}41%,92%{opacity:1;transform:none}97%,to{opacity:0;transform:none}}
.fade{animation:10s infinite both fade}@keyframes fade{0%,30%{opacity:1}36%,95%{opacity:0}to{opacity:1}}
.come{animation:10s infinite both come}@keyframes come{0%,34%{opacity:0}42%,92%{opacity:1}97%,to{opacity:0}}
.cursor{animation:blink 1.1s steps(1) infinite}@keyframes blink{50%{opacity:0}}
.flame{transform-box:fill-box;transform-origin:50% 100%;animation:flame 1.7s ease-in-out infinite alternate}
@keyframes flame{0%{transform:scale(.94,1) rotate(-2deg)}40%{transform:scale(1.04,.93) rotate(1.5deg)}to{transform:scale(.97,1.07) rotate(-1deg)}}
.seek{animation:10s infinite both seek}@keyframes seek{0%{transform:translateX(0)}15%{transform:translateX(var(--far))}30%{transform:translateX(0)}34%{opacity:1}36%,to{opacity:0;transform:translateX(0)}}
.scan{animation:10s infinite both scan}@keyframes scan{0%,22%{opacity:0;transform:none}26%{opacity:1}40%{opacity:1;transform:translateX(var(--far))}43%,to{opacity:0;transform:translateX(var(--far))}}
.drive{animation:10s infinite both drive ease-out}@keyframes drive{0%{transform:translateX(-46px)}22%,100%{transform:translateX(0)}}
.wait{animation:.5s infinite alternate wait}@keyframes wait{to{transform:translateY(-.6px)}}
.pile{animation:10s infinite both pile}@keyframes pile{0%{opacity:0;transform:translateY(-16px)}8%,94%{opacity:1;transform:none}to{opacity:0;transform:none}}
.sea{animation:4s infinite alternate ease-in-out sea}@keyframes sea{to{transform:translateX(9px)}}.ship{animation:5s infinite alternate ease-in-out ship}@keyframes ship{to{transform:translateY(1.6px)}}
@media (prefers-reduced-motion:reduce){.b,.fade,.seek,.scan{animation:none;opacity:0}.a,.come,.pile,.drive,.flame,.cursor,.wait,.sea,.ship{animation:none}}`;

/** A sheet that has gone wrong, then the app on two phones. */
function shop(p, W, H) {
  const { c } = p;
  const cols = W > 400 ? 9 : 8;
  const cw = 38;
  const x0 = (W - cols * cw) / 2;
  const roll = dice(11);
  const bad = new Set([13, 24, 31]);
  const cells = [rect(x0, 10, cols * cw, 17, c.panel)];
  for (let i = 0; i < cols; i++) cells.push(p.text("m4", 8.5, x0 + i * cw + cw / 2, 21.5, String.fromCharCode(65 + i), c.soft, { anchor: "middle" }));
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < cols; col++) {
      const x = x0 + col * cw;
      const y = 27 + row * 17;
      if (bad.has(row * cols + col)) cells.push(rect(x, y, cw, 17, c.delWord), p.text("m7", 8.5, x + cw / 2, y + 11.8, "#REF!", c.del, { anchor: "middle" }));
      else if (roll() > 0.22) cells.push(rect(x + 5, y + 6, 8 + roll() * 20, 4.5, c.line, 'rx="2"'));
    }
  }
  let lines = "";
  for (let i = 0; i <= cols; i++) lines += `M${x0 + i * cw} 10V112`;
  for (let i = 0; i <= 5; i++) lines += `M${x0} ${27 + i * 17}H${x0 + cols * cw}`;
  const phone = (x, tilt, screen) => `<g transform="translate(${x} ${H / 2}) rotate(${tilt})">${rect(-28, -54, 56, 108, c.ink, `rx="9" stroke="${c.soft}" stroke-width="1.4"`)}${rect(-24.5, -50.5, 49, 101, c.paper, 'rx="6"')}<circle cx="0" cy="-46.5" r="1.7" fill="${c.ink}"/>${screen}</g>`;
  const tile = (x, y, w, h, f) => rect(x, y, w, h, f, 'rx="2.5"');
  // Every figure is covered, as on my website: it is a real shop.
  const first = [tile(-20, -39, 26, 5, c.ink), tile(-20, -29, 18.5, 17, "#ddd2bd"), tile(1.5, -29, 18.5, 17, "#f3d9a4"), tile(-20, -8.5, 40, 25, "#ddd2bd"), tile(-16, -20, 10, 4, c.ink), tile(5.5, -20, 10, 4, "#a5640c"), ...[0, 1, 2].flatMap((i) => [tile(-16, -4.5 + i * 7, 15, 3, "#8c8371"), tile(7, -4.5 + i * 7, 9, 3, c.ink)]), tile(-20, 22, 40, 11, c.amber), tile(-7, 26, 14, 3, c.ink)].join("");
  const second = [tile(-20, -39, 20, 5, c.ink), ...[0, 1, 2, 3].flatMap((i) => [tile(-20, -28 + i * 14.5, 40, 11.5, "#ddd2bd"), tile(-16, -24 + i * 14.5, 17, 3.5, "#8c8371"), `<path d="M11 ${-22.6 + i * 14.5}l2.2 2.4 4-4.8" fill="none" stroke="#1a7f37" stroke-width="1.8" stroke-linecap="round"/>`]), tile(-20, 34, 40, 7, "#1a7f37")].join("");
  return `<g class="b">${cells.join("")}${path(lines, c.line, 0.8)}</g><g class="a">${phone(W / 2 - 46, -5, first)}${phone(W / 2 + 46, 5, second)}</g>`;
}

/** The road to the ship is there, and so is the paper on it. What clears it is not decided yet, so the truck waits. */
function border(p, W, H) {
  const { c } = p;
  const quay = 92;
  const s = W / 415;
  const x = (v) => r(v * s);
  const wood = "#c98a45";
  const shed = `${rect(x(18), 52, 62, 40, c.panel, `stroke="${c.soft}" stroke-width="1.2"`)}${path(`M${x(18) - 4} 53l${35} -17 ${35} 17`, c.soft, 1.6)}${rect(x(18) + 9, 68, 20, 24, c.line)}${rect(x(18) + 38, 63, 14, 11, c.amber, 'opacity=".85"')}`;
  const box = (a, b, f) => rect(a, b, 17, 9, f, 'rx="1"');
  const hull = x(292);
  const ship = `<g class="ship"><path d="M${hull} 78h${x(118)}l-9 17h${-x(118) + 22}z" fill="${c.soft}"/><path d="M${hull + x(118) - 26} 78v-26h17v26" fill="${c.panel}" stroke="${c.soft}" stroke-width="1.2"/>${rect(hull + x(118) - 22, 56, 9, 4, c.amber)}${box(hull + 9, 68, wood)}${box(hull + 28, 68, "#2f8f83")}${box(hull + 9, 58, "#2f8f83")}${W > 400 ? box(hull + 47, 68, "#3b6ea8") + box(hull + 28, 58, c.amber) : ""}</g>`;
  const sea = `<g class="sea">${path(`M${hull - 14} 100q6-4 12 0t12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0`, c.hunkFg, 1.3, 'opacity=".55"')}${path(`M${hull - 6} 107q6-4 12 0t12 0 12 0 12 0 12 0 12 0 12 0 12 0`, c.hunkFg, 1.3, 'opacity=".3"')}</g>`;
  const at = x(122);
  const truck = `<g class="drive"><g class="wait">${rect(at, 66, 43, 20, c.amber, 'rx="1.5"')}${path(`M${at + 8} 69v14M${at + 15} 69v14M${at + 22} 69v14M${at + 29} 69v14M${at + 36} 69v14`, "#8a5a08", 1)}<path d="M${at + 45} 72h9l6 7v7h-15z" fill="${c.fg}"/><path d="M${at + 49} 74.5h4l3.5 4.5h-7.5z" fill="${c.bg}"/></g><circle cx="${at + 11}" cy="87.5" r="4.6" fill="${c.ink}" stroke="${c.soft}" stroke-width="1.4"/><circle cx="${at + 33}" cy="87.5" r="4.6" fill="${c.ink}" stroke="${c.soft}" stroke-width="1.4"/><circle cx="${at + 53}" cy="87.5" r="4.6" fill="${c.ink}" stroke="${c.soft}" stroke-width="1.4"/></g>`;
  const px = x(222);
  const roll = dice(5);
  const papers = Array.from({ length: 11 }, (_, i) => {
    const y = 87 - i * 5.4;
    const slip = (roll() - 0.5) * 9;
    const turn = (roll() - 0.5) * 7;
    return `<g class="pile" style="animation-delay:${r(i * 0.28)}s"><g transform="rotate(${r(turn)} ${px + 18} ${y})">${rect(px + slip, y - 1, 37, 5, c.paper, `stroke="#a99c84" stroke-width=".7"`)}${path(`M${r(px + slip + 4)} ${r(y + 1.6)}h${r(10 + roll() * 16)}`, "#8c8371", 1)}</g></g>`;
  }).join("");
  return `${path(`M0 ${quay}H${hull - 18}v24`, c.line, 2)}${path(`M${x(90)} ${quay + 9}h${hull - 40 - x(90)}`, c.line, 1.6, 'stroke-dasharray="9 8"')}${shed}${sea}${ship}${truck}${papers}`;
}

/** Every dot is one of many codes. One of them is right. */
function codes(p, W, H) {
  const { c } = p;
  const pitch = 5;
  const cols = Math.floor((W - 28) / pitch);
  const x0 = (W - cols * pitch) / 2;
  const dots = `<defs><pattern id="dots" width="${pitch}" height="${pitch}" patternUnits="userSpaceOnUse" x="${x0}" y="10"><rect x="1" y="1" width="2.4" height="2.4" rx=".6" fill="${c.line}"/></pattern></defs>`;
  const field = `${dots}${rect(x0, 10, cols * pitch, 100, "url(#dots)")}`;
  const hitX = x0 + Math.floor(cols * 0.2) * pitch;
  const hitY = 10 + 13 * pitch;
  const seek = `<g class="seek" style="--far:${cols * pitch - 22}px">${rect(x0, 8, 20, 104, c.del, 'opacity=".22" rx="3"')}</g>`;
  const tagX = W > 400 ? 132 : 92;
  const tagW = W - tagX - 18;
  const tag = `${path(`M${hitX + 2} ${hitY + 2}L${tagX} ${hitY - 20}`, c.amber, 1.4)}<circle cx="${hitX + 2.2}" cy="${hitY + 2.2}" r="7" fill="none" stroke="${c.amber}" stroke-width="1.4"/>${rect(hitX, hitY, 4.4, 4.4, c.amber, 'rx="1"')}
    ${rect(tagX, 21, tagW, 78, c.bg, `rx="7" stroke="${c.amber}" stroke-width="1.4"`)}${[..."73181500"].map((d, i) => { const step = (tagW - 28) / 8.6; const x = tagX + 14 + i * step + (i > 3 ? step * 0.3 : 0) + (i > 5 ? step * 0.3 : 0); return rect(x, 31, step - 3, 28, c.panel, `rx="3" stroke="${c.line}"`) + p.text("m7", 17, x + (step - 3) / 2, 51.2, d, c.fg, { anchor: "middle" }); }).join("")}
    ${p.text("s5", W > 400 ? 12.5 : 11.5, tagX + 14, 80, "“Other screws and bolts”", c.soft)}`;
  return `${field}${seek}<g class="come">${rect(0, 0, W, H, c.bg, 'opacity=".45"')}${tag}</g>`;
}

/** The usual way to change a PDF, and the right one. */
function page(p, W, H) {
  const { c } = p;
  const w = Math.min(330, W - 40);
  const x = (W - w) / 2;
  const size = W > 400 ? 17 : 15.5;
  const y = 72;
  const start = x + 24;
  const one = "Payment is due within ";
  const at = start + Picture.width("s5", size, one);
  const num = Picture.width("s5", size, "45");
  const rule = (yy, ww) => rect(start, yy, ww, 4.5, "#cfc4ae", 'rx="2"');
  const sheet = `${rect(x, 12, w, H, c.paper, `rx="3" stroke="#b9ad97" stroke-width=".8"`)}${rect(start, 28, 92, 7, "#8c8371", 'rx="2"')}${rule(45, w - 60)}${p.text("s5", size, start, y, one, c.ink)}${p.text("s5", size, at + num, y, " days.", c.ink)}${rule(90, w - 48)}${rule(102, w - 110)}`;
  const wrong = `<g class="fade">${p.text("s5", size, at, y, "30", c.ink)}${rect(at - 4, y - size - 1, num + 6, size + 6, "#ffffff", `stroke="${c.del}" stroke-width="1.3"`)}${p.text("m7", size * 0.98, at - 1.5, y - 2.4, "45", "#444")}</g>`;
  const right = `<g class="come">${rect(at - 2.5, y - size + 0.5, num + 5, size + 5, "#aceebb", 'rx="2.5"')}${p.text("s5", size, at, y, "45", c.ink)}</g>`;
  return sheet + wrong + right;
}

/** The shelves are full and the candles are lit. The sign on the door is the owner's to turn. */
function candles(p, W, H) {
  const { c } = p;
  const w = Math.min(330, W - 36);
  const x = (W - w) / 2;
  const stripes = Array.from({ length: 11 }, (_, i) => { const s = w / 11; return `<path d="M${r(x + i * s)} 10h${r(s)}v13a${r(s / 2)} 6 0 0 1 ${r(-s)} 0z" fill="${i % 2 ? c.paper : c.amber}" stroke="${c.line}" stroke-width=".8"/>`; }).join("");
  const glass = rect(x + 6, 28, w - 86, 82, c.panel, `stroke="${c.soft}" stroke-width="1.4"`);
  const shelf = (w - 86) / 4;
  const wax = ["#efe3cd", "#e7b98a", "#d9c3e0", "#efe3cd"];
  const heights = [30, 42, 24, 36];
  const lit = heights.map((h, i) => {
    const cx = x + 6 + shelf * (i + 0.5);
    const top = 100 - h;
    return `<circle class="glow" cx="${r(cx)}" cy="${top - 8}" r="19" fill="${c.amber}" opacity=".16"/>${rect(cx - 11, top, 22, h, wax[i], 'rx="3"')}${path(`M${r(cx)} ${top}v-4`, c.ink, 1.4)}<g class="flame" style="animation-delay:${-i * 0.5}s"><path d="M${r(cx)} ${top - 18}c5 6 5.4 14 0 15c-5.4-1-5-9 0-15z" fill="${c.amber}"/><path d="M${r(cx)} ${top - 12}c2.4 3 2.4 8 0 8.6c-2.4-.6-2.4-5.600 0-8.6z" fill="#fff3d6"/></g>`;
  }).join("");
  const door = x + w - 70;
  const sign = `${rect(door, 28, 62, 82, c.panel, `stroke="${c.soft}" stroke-width="1.4"`)}<circle cx="${door + 54}" cy="76" r="2.4" fill="${c.soft}"/>${path(`M${door + 31} 42l-16 13M${door + 31} 42l16 13`, c.soft, 1.1)}${rect(door + 7, 55, 48, 18, c.paper, 'rx="2.5"')}${p.text("m7", 9.5, door + 31, 67.3, "CLOSED", c.ink, { anchor: "middle" })}`;
  return `${glass}${path(`M${x + 6} 100.500h${w - 86}`, c.soft, 1.4)}${lit}${sign}${path(`M${x - 6} 110.500h${w + 12}`, c.line, 2)}${stripes}`;
}

/** A doctor's hand on one side of the light, plain names on the other. */
function slip(p, W, H) {
  const { c } = p;
  const w = Math.min(300, W - 50);
  const x = (W - w) / 2;
  const roll = dice(23);
  // Loops, hooks and stems in no order: it looks like writing and says nothing.
  const strokes = ["q3-9 5-2t-2 5q4 3 6-3", "c1-14 7-15 5-3s-3 9 2 6", "q1-6 4-5t2 5q3-1 3-3", "c-1 9-6 10-5 4s6-9 9-8", "q2-4 5-4q-6 2-3 5q3 1 5-3", "l2-11l1 11q3-7 5-4t2 3"];
  const scrawl = (y, words) => {
    let d = "";
    let at = x + 46;
    for (const n of words) {
      d += `M${r(at)} ${r(y + roll() * 3)}`;
      for (let i = 0; i < n; i++) d += strokes[Math.floor(roll() * strokes.length)];
      at += n * 6.6 + 15;
    }
    return path(d, "#2b4a8a", 1.6);
  };
  const paper = `${rect(x, 9, w, H, c.paper, `rx="3" stroke="#b9ad97" stroke-width=".8"`)}${p.text("s5", 21, x + 16, 36, "R", c.ink)}${path(`M${x + 24} 30l11 12M${x + 34.500} 30l-10.500 12`, c.ink, 1.8)}${rect(x + 46, 23, 88, 4.5, "#cfc4ae", 'rx="2"')}`;
  const wide = W > 400 ? 14 : 13;
  const pill = (y, name, dose) => `${rect(x + 44, y - 15, w - 62, 21, "#aceebb", 'rx="4"')}${p.text("s5", wide, x + 53, y, name, c.ink)}${p.text("m4", wide - 1.5, x + w - 27, y, dose, "#3d5a45", { anchor: "end" })}`;
  const light = `<g class="scan" style="--far:${w - 10}px">${rect(x, 4, 10, H, c.add, 'opacity=".35"')}${rect(x + 9, 4, 2, H, c.add)}</g>`;
  return `${paper}<g class="fade">${scrawl(62, [8, 5, 6])}${scrawl(85, [6, 9])}${scrawl(107, [9, 4, 5])}</g><g class="come">${pill(63, "Paracetamol", "500 mg")}${pill(88, "Cetirizine", "10 mg")}</g>${light}`;
}
