// Draws every picture of this profile: node tools/draw.mjs [hero] [cards]
import { mkdirSync, writeFileSync } from "node:fs";
import { hero } from "./hero.mjs";
import { CARDS, card } from "./cards.mjs";

const out = new URL("../assets/", import.meta.url);
mkdirSync(out, { recursive: true });
const wanted = process.argv.slice(2);
const want = (name) => wanted.length === 0 || wanted.includes(name);
const save = (name, svg) => writeFileSync(new URL(`${name}.svg`, out), svg + "\n");

for (const theme of ["dark", "light"]) {
  for (const [size, wide] of [["", true], ["-phone", false]]) {
    if (want("hero")) save(`hero${size}-${theme}`, hero(theme, wide));
    if (want("cards")) for (const one of CARDS) save(`${one.id}${size}-${theme}`, card(one, theme, wide));
  }
}
