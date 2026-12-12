import { test, expect } from "bun:test";
import { getStageArt, EGG_ART } from "./art.ts";
import { SPECIES } from "./engine.ts";

const bones = (species: string, hat = "none") =>
  ({ species, eye: "°", hat, rarity: "rare", shiny: false, stats: {}, peak: "WISDOM", dump: "CHAOS" }) as any;
const width = (s: string) => [...s].length; // every stage glyph is one column wide

test("egg stage draws the species egg, hatchling the species art", () => {
  expect(getStageArt(bones("duck"), 1).join("\n")).toContain("( °.° )");
  expect(EGG_ART.duck[0].some((l) => l.includes("{E}"))).toBe(true);
  expect(getStageArt(bones("duck"), 2).join("\n")).toContain("<(° )___");
});

test("every species gets a closed, even frame at stages 6 and 7", () => {
  for (const sp of SPECIES) {
    for (const stage of [6, 7]) {
      const art = getStageArt(bones(sp), stage, 1);
      const widths = art.map(width);
      expect(new Set(widths).size).toBe(1);
      expect(art[0][0]).toBe(stage === 6 ? "╭" : "╔");
      expect(art.at(-1)![0]).toBe(stage === 6 ? "╰" : "╚");
    }
  }
});

test("stages differ from each other and the hat stays on top", () => {
  const shapes = [1, 2, 3, 4, 5, 6, 7].map((st) => getStageArt(bones("cat", "crown"), st).join("\n"));
  expect(new Set(shapes).size).toBe(7);
  for (const s of shapes) expect(s.split("\n")[0].trim()).toBe("\\^^^/");
});

test("cosmic stars move between animation frames", () => {
  const f = [0, 1, 2].map((i) => getStageArt(bones("owl"), 7, i).join("\n"));
  expect(new Set(f).size).toBe(3);
});
