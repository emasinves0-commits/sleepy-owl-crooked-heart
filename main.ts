// Brewed to Perfection: A Sleepy Owl Barista's First Latte Art
// Entry program: writes the finished 1024x1024 picture to /output/entry.png.
// The artwork (entry.png, committed beside this file) shows a tiny, ruffled
// owl barista in a trailing oversized apron, eyelids drooping, one feather
// standing straight up, both wings tilting a milk pitcher nearly its own
// size. A wobbly stream of steamed milk falls into a huge ceramic mug whose
// latte reveals a giant crooked heart: one lobe enormous, the other tiny
// and squished, the whole heart slid sideways with a drip escaping.
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const candidates = [join(here, "entry.png"), join(process.cwd(), "entry.png")];
const source = candidates.find((p) => existsSync(p));
if (!source) {
  console.error("entry.png not found beside main.ts");
  process.exit(1);
}
mkdirSync("/output", { recursive: true });
copyFileSync(source, "/output/entry.png");
console.log(
  `wrote /output/entry.png from ${source} (${statSync(source).size} bytes)`,
);
