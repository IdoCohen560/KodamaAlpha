/**
 * Kodama ASCII art for all 25 species
 *
 * Each species has 3 animation frames (idle variations) for Hatchling+ stage.
 * Each frame is 5 lines, ~12 chars wide.
 * {E} is replaced with the eye character at render time.
 *
 * Egg art (Evolution Stage 1, levels 1-4): 2-line species-tinted eggs.
 */

import type { Species, Eye, Hat, Rarity, StatName, BuddyBones } from "./engine.ts";

// ─── Egg art (Stage 1, used when level < 5) ────────────────────────────────

export const EGG_ART: Record<Species, string[][]> = {
  duck:      [["   ___   ", "  / ~ \\  ", " ( {E}.{E} ) ", "  \\___/  ", "         "]],
  goose:     [["   ___   ", "  / ^ \\  ", " ( {E}.{E} ) ", "  \\___/  ", "         "]],
  blob:      [["   ___   ", "  / . \\  ", " ( {E}.{E} ) ", "  \\___/  ", "         "]],
  cat:       [["   ___   ", "  /\\ /\\  ", " ( {E}.{E} ) ", "  \\___/  ", "         "]],
  dragon:    [["   ___   ", "  / ~ \\  ", " ({E}^{E}) ", "  \\___/  ", "   ~~~   "]],
  octopus:   [["   ___   ", "  / ~ \\  ", " ( {E}.{E} ) ", "  \\___/  ", "  /\\/\\   "]],
  owl:       [["   ___   ", "  /\\ /\\  ", " (({E})({E}))", "  \\___/  ", "         "]],
  penguin:   [["   ___   ", "  / . \\  ", " ({E}>{E}) ", "  \\___/  ", "         "]],
  turtle:    [["   ___   ", "  /===\\  ", " ( {E}.{E} ) ", "  \\___/  ", "         "]],
  snail:     [["   ___   ", "  / @ \\  ", " ({E} .  ) ", "  \\___/  ", "  ~~~~   "]],
  ghost:     [["   ___   ", "  / . \\  ", " ( {E}.{E} ) ", "  \\___/  ", "  ~`~`   "]],
  axolotl:   [["   ___   ", " }/ . \\{ ", " ({E}.{E}) ", "  \\___/  ", "         "]],
  capybara:  [["   ___   ", "  / o \\  ", " ( {E}.{E} ) ", "  \\___/  ", "         "]],
  cactus:    [["   ___   ", "  /| |\\  ", " ( {E}.{E} ) ", "  \\___/  ", "         "]],
  robot:     [["   ___   ", "  /[=]\\  ", " [ {E}.{E} ] ", "  \\___/  ", "         "]],
  rabbit:    [["   ___   ", "  /| |\\  ", " ( {E}.{E} ) ", "  \\___/  ", "         "]],
  mushroom:  [["   ___   ", "  /oOo\\  ", " ( {E}.{E} ) ", "  \\___/  ", "         "]],
  chonk:     [["   ___   ", "  / . \\  ", " ({E} .{E} )", "  \\___/  ", "         "]],
  fox:       [["   ___   ", "  /\\ /\\  ", " ({E}w{E}) ", "  \\___/  ", "    ~    "]],
  bat:       [["   ___   ", " \\/ . \\/  ", " ({E}v{E}) ", "  \\___/  ", "         "]],
  panda:     [["   ___   ", "  /o o\\  ", " ({E}.{E}) ", "  \\___/  ", "         "]],
  phoenix:   [["   ___   ", "  /~^~\\  ", " ({E}^{E}) ", "  \\___/  ", "   ~~    "]],
  wolf:      [["   ___   ", "  /\\ /\\  ", " ({E}w{E}) ", "  \\___/  ", "         "]],
  slime:     [["   ___   ", "  / . \\  ", " .({E}{E}). ", "  \\___/  ", "  ~~~~   "]],
  crystal:   [["   /\\    ", "  / .\\   ", " /{E}|{E}\\ ", "  \\__/   ", "         "]],
};

// ─── Species art: 3 frames × 5 lines each ──────────────────────────────────

export const SPECIES_ART: Record<Species, string[][]> = {
  duck: [
    ["            ", "    __      ", "  <({E} )___  ", "   (  ._>   ", "    `--'    "],
    ["            ", "    __      ", "  <({E} )___  ", "   (  ._>   ", "    `--'~   "],
    ["            ", "    __      ", "  <({E} )___  ", "   (  .__>  ", "    `--'    "],
  ],
  goose: [
    ["            ", "     ({E}>    ", "     ||     ", "   _(__)_   ", "    ^^^^    "],
    ["            ", "    ({E}>     ", "     ||     ", "   _(__)_   ", "    ^^^^    "],
    ["            ", "     ({E}>>   ", "     ||     ", "   _(__)_   ", "    ^^^^    "],
  ],
  blob: [
    ["            ", "   .----.   ", "  ( {E}  {E} )  ", "  (      )  ", "   `----'   "],
    ["            ", "  .------.  ", " (  {E}  {E}  ) ", " (        ) ", "  `------'  "],
    ["            ", "    .--.    ", "   ({E}  {E})   ", "   (    )   ", "    `--'    "],
  ],
  cat: [
    ["            ", "   /\\_/\\    ", "  ( {E}   {E})  ", "  (  \u03c9  )   ", "  (\")_(\")   "],
    ["            ", "   /\\_/\\    ", "  ( {E}   {E})  ", "  (  \u03c9  )   ", "  (\")_(\")~  "],
    ["            ", "   /\\-/\\    ", "  ( {E}   {E})  ", "  (  \u03c9  )   ", "  (\")_(\")   "],
  ],
  dragon: [
    ["            ", "  /^\\  /^\\  ", " <  {E}  {E}  > ", " (   ~~   ) ", "  `-vvvv-'  "],
    ["            ", "  /^\\  /^\\  ", " <  {E}  {E}  > ", " (        ) ", "  `-vvvv-'  "],
    ["   ~    ~   ", "  /^\\  /^\\  ", " <  {E}  {E}  > ", " (   ~~   ) ", "  `-vvvv-'  "],
  ],
  octopus: [
    ["            ", "   .----.   ", "  ( {E}  {E} )  ", "  (______)  ", "  /\\/\\/\\/\\  "],
    ["            ", "   .----.   ", "  ( {E}  {E} )  ", "  (______)  ", "  \\/\\/\\/\\/  "],
    ["     o      ", "   .----.   ", "  ( {E}  {E} )  ", "  (______)  ", "  /\\/\\/\\/\\  "],
  ],
  owl: [
    ["            ", "   /\\  /\\   ", "  (({E})({E}))  ", "  (  ><  )  ", "   `----'   "],
    ["            ", "   /\\  /\\   ", "  (({E})({E}))  ", "  (  ><  )  ", "   .----.   "],
    ["            ", "   /\\  /\\   ", "  (({E})(-))  ", "  (  ><  )  ", "   `----'   "],
  ],
  penguin: [
    ["            ", "  .---.     ", "  ({E}>{E})     ", " /(   )\\    ", "  `---'     "],
    ["            ", "  .---.     ", "  ({E}>{E})     ", " |(   )|    ", "  `---'     "],
    ["  .---.     ", "  ({E}>{E})     ", " /(   )\\    ", "  `---'     ", "   ~ ~      "],
  ],
  turtle: [
    ["            ", "   _,--._   ", "  ( {E}  {E} )  ", " /[______]\\ ", "  ``    ``  "],
    ["            ", "   _,--._   ", "  ( {E}  {E} )  ", " /[______]\\ ", "   ``  ``   "],
    ["            ", "   _,--._   ", "  ( {E}  {E} )  ", " /[======]\\ ", "  ``    ``  "],
  ],
  snail: [
    ["            ", " {E}    .--.  ", "  \\  ( @ )  ", "   \\_`--'   ", "  ~~~~~~~   "],
    ["            ", "  {E}   .--.  ", "  |  ( @ )  ", "   \\_`--'   ", "  ~~~~~~~   "],
    ["            ", " {E}    .--.  ", "  \\  ( @  ) ", "   \\_`--'   ", "   ~~~~~~   "],
  ],
  ghost: [
    ["            ", "   .----.   ", "  / {E}  {E} \\  ", "  |      |  ", "  ~`~``~`~  "],
    ["            ", "   .----.   ", "  / {E}  {E} \\  ", "  |      |  ", "  `~`~~`~`  "],
    ["    ~  ~    ", "   .----.   ", "  / {E}  {E} \\  ", "  |      |  ", "  ~~`~~`~~  "],
  ],
  axolotl: [
    ["            ", "}~(______)~{", "}~({E} .. {E})~{", "  ( .--. )  ", "  (_/  \\_)  "],
    ["            ", "~}(______){~", "~}({E} .. {E}){~", "  ( .--. )  ", "  (_/  \\_)  "],
    ["            ", "}~(______)~{", "}~({E} .. {E})~{", "  (  --  )  ", "  ~_/  \\_~  "],
  ],
  capybara: [
    ["            ", "  n______n  ", " ( {E}    {E} ) ", " (   oo   ) ", "  `------'  "],
    ["            ", "  n______n  ", " ( {E}    {E} ) ", " (   Oo   ) ", "  `------'  "],
    ["    ~  ~    ", "  u______n  ", " ( {E}    {E} ) ", " (   oo   ) ", "  `------'  "],
  ],
  cactus: [
    ["            ", " n  ____  n ", " | |{E}  {E}| | ", " |_|    |_| ", "   |    |   "],
    ["            ", "    ____    ", " n |{E}  {E}| n ", " |_|    |_| ", "   |    |   "],
    [" n        n ", " |  ____  | ", " | |{E}  {E}| | ", " |_|    |_| ", "   |    |   "],
  ],
  robot: [
    ["            ", "   .[||].   ", "  [ {E}  {E} ]  ", "  [ ==== ]  ", "  `------'  "],
    ["            ", "   .[||].   ", "  [ {E}  {E} ]  ", "  [ -==- ]  ", "  `------'  "],
    ["     *      ", "   .[||].   ", "  [ {E}  {E} ]  ", "  [ ==== ]  ", "  `------'  "],
  ],
  rabbit: [
    ["            ", "   (\\__/)   ", "  ( {E}  {E} )  ", " =(  ..  )= ", "  (\")__(\")" ],
    ["            ", "   (|__/)   ", "  ( {E}  {E} )  ", " =(  ..  )= ", "  (\")__(\")" ],
    ["            ", "   (\\__/)   ", "  ( {E}  {E} )  ", " =( .  . )= ", "  (\")__(\")" ],
  ],
  mushroom: [
    ["            ", " .-o-OO-o-. ", "(__________)","   |{E}  {E}|   ", "   |____|   "],
    ["            ", " .-O-oo-O-. ", "(__________)","   |{E}  {E}|   ", "   |____|   "],
    ["   . o  .   ", " .-o-OO-o-. ", "(__________)","   |{E}  {E}|   ", "   |____|   "],
  ],
  chonk: [
    ["            ", "  /\\    /\\  ", " ( {E}    {E} ) ", " (   ..   ) ", "  `------'  "],
    ["            ", "  /\\    /|  ", " ( {E}    {E} ) ", " (   ..   ) ", "  `------'  "],
    ["            ", "  /\\    /\\  ", " ( {E}    {E} ) ", " (   ..   ) ", "  `------'~ "],
  ],
  fox: [
    ["            ", "   /\\_/\\    ", "  ({E} w {E})>  ", "  (  ~  )   ", "  (\")_(\")~  "],
    ["            ", "   /\\_/\\    ", "  ({E} w {E})>  ", "  (  ~  )   ", "  (\")_(\")   "],
    ["            ", "   /\\_/\\    ", "  ({E} w {E})>> ", "  (  ~  )   ", "  (\")_(\")~  "],
  ],
  bat: [
    ["            ", " \\\\  __  // ", "  ({E}vv{E})   ", "  (    )    ", "  //  \\\\    "],
    ["            ", "  \\\\ __ //  ", "  ({E}vv{E})   ", "  (    )    ", " //    \\\\   "],
    ["            ", " \\\\  __  // ", "  ({E}vv{E})   ", "  (  ~ )    ", "  //  \\\\    "],
  ],
  panda: [
    ["            ", "  n______n  ", " ({E}  oo  {E}) ", " (   ..   ) ", "  `------'  "],
    ["            ", "  n______n  ", " ({E}  oo  {E}) ", " (   .O   ) ", "  `------'  "],
    ["            ", "  n______n  ", " ({E}  oo  {E}) ", " (  ..    ) ", "  `------'  "],
  ],
  phoenix: [
    ["   ~  ~     ", "  /^\\  /^\\  ", " < {E}  {E} >  ", " (  ^^   )  ", "  `~vvv~'   "],
    ["    ~ ~     ", "  /^\\  /^\\  ", " < {E}  {E} >  ", " (  ^^   )  ", "  `~vvv~'~  "],
    ["  ~    ~    ", "  /^\\  /^\\  ", " < {E}  {E} >  ", " (  ^^   )  ", " ~~vvvv~~   "],
  ],
  wolf: [
    ["            ", "   /\\ /\\    ", "  / {E} w {E} \\  ", "  |  __  |  ", "   \\____/   "],
    ["            ", "   /\\ /\\    ", "  / {E} w {E} \\  ", "  |  __  |  ", "   \\____/~  "],
    ["     *      ", "   /\\ /\\    ", "  / {E} w {E} \\  ", "  |  __  |  ", "   \\____/   "],
  ],
  slime: [
    ["            ", "   .----.   ", "  .({E}  {E}).  ", "  (      )  ", "   `~~~~'   "],
    ["            ", "  .------.  ", " .( {E}  {E} ). ", " (        ) ", "  `~~~~~~'  "],
    ["            ", "    .--.    ", "   .({E}{E}).   ", "   (    )   ", "    `~~'    "],
  ],
  crystal: [
    ["            ", "    /\\      ", "   /{E}|{E}\\    ", "  / |  | \\  ", "  \\_|__|_/  "],
    ["     *      ", "    /\\      ", "   /{E}|{E}\\    ", "  / |  | \\  ", "  \\_|__|_/  "],
    ["            ", "    /\\      ", "   /{E}|{E}\\    ", "  /  ||  \\  ", "  \\_|__|_/  "],
  ],
};

// ─── Hat art ────────────────────────────────────────────────────────────────

export const HAT_ART: Record<Hat, string> = {
  none:      "",
  crown:     "   \\^^^/    ",
  tophat:    "   [___]    ",
  propeller: "    -+-     ",
  halo:      "   (   )    ",
  wizard:    "    /^\\     ",
  beanie:    "   (___)    ",
  tinyduck:  "    ,>      ",
};

// ─── Rarity ANSI colors ────────────────────────────────────────────────────

const RARITY_COLOR: Record<Rarity, string> = {
  common:    "\x1b[38;2;153;153;153m",  // inactive   rgb(153,153,153)
  uncommon:  "\x1b[38;2;78;186;101m",   // success    rgb(78,186,101)
  rare:      "\x1b[38;2;177;185;249m",  // permission rgb(177,185,249)
  epic:      "\x1b[38;2;175;135;255m",  // autoAccept rgb(175,135,255)
  legendary: "\x1b[38;2;255;193;7m",    // warning    rgb(255,193,7)
};

// Shiny colors — distinct from all rarity colors (gray/green/blue/purple/gold)
const SHINY_COLORS_ANSI: Record<string, string> = {
  cyan:   "\x1b[38;2;0;229;255m",    // #00e5ff — electric cyan
  red:    "\x1b[38;2;255;69;58m",     // #ff453a — vivid red
  yellow: "\x1b[38;2;255;214;10m",    // #ffd60a — bright yellow
};
const SHINY_COLOR_DEFAULT = SHINY_COLORS_ANSI.cyan;

function getShinyColor(shinyColor?: string): string {
  return SHINY_COLORS_ANSI[shinyColor ?? "cyan"] ?? SHINY_COLOR_DEFAULT;
}
const BOLD = "\x1b[1m";
const DIM = "\x1b[2m";
const NC = "\x1b[0m";

export const RARITY_STARS: Record<Rarity, string> = {
  common: "\u2605",
  uncommon: "\u2605\u2605",
  rare: "\u2605\u2605\u2605",
  epic: "\u2605\u2605\u2605\u2605",
  legendary: "\u2605\u2605\u2605\u2605\u2605",
};

// ─── Display width helpers ──────────────────────────────────────────────────

function stripAnsi(s: string): string { return s.replace(/\x1b\[[^m]*m/g, ""); }

function charWidth(cp: number): number {
  if (cp >= 0xFE00 && cp <= 0xFE0F) return 0;
  if (cp === 0x200D) return 0;
  if (cp >= 0x1F000) return 2;
  if (cp === 0x2728) return 2; // ✨
  if (cp >= 0x2600 && cp <= 0x27BF) return 1;
  if (cp >= 0x2500 && cp <= 0x259F) return 1;
  if (cp >= 0x3000 && cp <= 0x9FFF) return 2;
  if (cp >= 0xFF01 && cp <= 0xFF60) return 2;
  return 1;
}

function displayWidth(s: string): number {
  let w = 0;
  for (const ch of stripAnsi(s)) w += charWidth(ch.codePointAt(0)!);
  return w;
}

/** Pad string with spaces to reach target display width */
function dpad(s: string, targetW: number): string {
  const w = displayWidth(s);
  return w < targetW ? s + " ".repeat(targetW - w) : s;
}

// ─── Render functions ───────────────────────────────────────────────────────

// ─── Evolution stages ───────────────────────────────────────────────────────
// One generic design per stage wraps any species art, so all 25 species
// evolve without 175 hand-drawn sprites. Mirrored in statusline/stage-art.sh.
//   1 Egg        species egg           5 Elder   sparkles + glowing base
//   2 Hatchling  species art           6 Mythic  box-drawing frame
//   3 Juvenile   ground line           7 Cosmic  double frame, stars that move per frame
//   4 Adult      side marks + base

const COSMIC = [
  { top: ["╔✦", "✧╗"], bot: ["╚✧", "✦╝"], left: "║⋆║·", right: "·║⋆║" },
  { top: ["╔✧", "⋆╗"], bot: ["╚⋆", "✧╝"], left: "·║✦║", right: "║✦║·" },
  { top: ["╔⋆", "✦╗"], bot: ["╚✦", "⋆╝"], left: "║·║✧", right: "✧║·║" },
];

/** Wrap art lines (no hat, no blank lines) in the stage's decoration. Returns the left pad added. */
export function decorateStage(art: string[], stage: number, frame: number = 0): { lines: string[]; pad: number } {
  const W = Math.max(0, ...art.map(displayWidth));
  const body = art.map((l) => dpad(l, W));
  const side = (i: number, l: string, r: string) => `${l} ${body[i]} ${r}`;
  switch (stage) {
    case 3:
      return { lines: [...art, "·" + "─".repeat(Math.max(0, W - 2)) + "·"], pad: 0 };
    case 4:
      return { lines: [...body.map((_, i) => i === 1 ? side(i, "‹", "›") : i === 2 ? side(i, "·", "·") : side(i, " ", " ")), "·─" + "═".repeat(W) + "─·"], pad: 2 };
    case 5:
      return { lines: ["✧ " + " ".repeat(W) + " ✧", ...body.map((_, i) => i === 1 ? side(i, "✦", "✦") : i === 2 ? side(i, "·", "·") : side(i, " ", " ")), "✧─" + "═".repeat(W) + "─✧"], pad: 2 };
    case 6:
      return { lines: ["╭✦" + "─".repeat(W) + "✦╮", ...body.map((_, i) => side(i, "│", "│")), "╰✦" + "─".repeat(W) + "✦╯"], pad: 2 };
    case 7: {
      const c = COSMIC[frame % 3];
      return { lines: [c.top[0] + "═".repeat(W) + c.top[1], ...body.map((_, i) => side(i, c.left[i] ?? "║", c.right[i] ?? "║")), c.bot[0] + "═".repeat(W) + c.bot[1]], pad: 2 };
    }
    default:
      return { lines: art, pad: 0 };
  }
}

/** Species (or egg) art for an evolution stage, hat on top, common indent removed. */
export function getStageArt(bones: BuddyBones, stage: number, frame: number = 0): string[] {
  const frames = stage <= 1 ? EGG_ART[bones.species] : SPECIES_ART[bones.species];
  const art = frames[frame % frames.length].map((l) => l.replace(/\{E\}/g, bones.eye).trimEnd()).filter((l) => l.trim());
  const hat = HAT_ART[bones.hat].trimEnd();
  const lead = Math.min(...[...art, hat].filter((l) => l.trim()).map((l) => l.length - l.trimStart().length));
  const { lines, pad } = decorateStage(art.map((l) => l.slice(lead)), stage, frame);
  return hat ? [" ".repeat(pad) + hat.slice(lead), ...lines] : lines;
}

export function renderCompanionCard(
  bones: BuddyBones,
  name: string,
  personality: string,
  reaction?: string,
  frame: number = 0,
  width: number = 40,
  stage: number = 2,
): string {
  const color = RARITY_COLOR[bones.rarity];
  const stars = RARITY_STARS[bones.rarity];
  const shiny = bones.shiny ? `${getShinyColor(bones.shinyColor)}\u2728 ${NC}` : "";
  const art = getStageArt(bones, stage, frame);

  // Build the card
  const W = Math.max(24, width);
  const hr = "\u2500".repeat(W - 2);
  const lines: string[] = [];

  // Top border
  lines.push(`${color}\u256d${hr}\u256e${NC}`);

  // Inner width = W - 2 (borders), content area = W - 4 (borders + padding)
  const innerW = W - 4;

  // Species art (centered)
  for (const artLine of art) {
    if (!artLine.trim()) continue;
    lines.push(`${color}\u2502${NC}  ${dpad(artLine, innerW)}${color}\u2502${NC}`);
  }

  // Separator
  lines.push(`${color}\u251c${"╌".repeat(W - 2)}\u2524${NC}`);

  // Name + rarity
  const nameStarsRaw = `${BOLD}${name}${NC}  ${color}${stars}${NC}`;
  lines.push(`${color}\u2502${NC}  ${nameStarsRaw}${" ".repeat(Math.max(0, innerW - displayWidth(name) - 2 - displayWidth(stars)))}${color}\u2502${NC}`);

  const rarityRaw = `${shiny}${color}${BOLD}${bones.rarity.toUpperCase()}${NC} ${bones.species}`;
  const rarityVis = (bones.shiny ? 3 : 0) + bones.rarity.length + 1 + bones.species.length;
  lines.push(`${color}\u2502${NC}  ${rarityRaw}${" ".repeat(Math.max(0, innerW - rarityVis))}${color}\u2502${NC}`);

  // Eye + Hat info
  const cosmeticLine = `eye: ${bones.eye}  hat: ${bones.hat}`;
  lines.push(`${color}\u2502${NC}  ${DIM}${cosmeticLine}${NC}${" ".repeat(Math.max(0, innerW - displayWidth(cosmeticLine)))}${color}\u2502${NC}`);

  // Separator
  lines.push(`${color}\u251c${"╌".repeat(W - 2)}\u2524${NC}`);

  // Stats
  const STAT_NAMES: StatName[] = ["DEBUGGING", "PATIENCE", "CHAOS", "WISDOM", "SNARK"];
  for (const stat of STAT_NAMES) {
    const val = bones.stats[stat];
    const filled = Math.round(val / 10);
    const bar = "\u2588".repeat(filled) + "\u2591".repeat(10 - filled);
    const label = stat.slice(0, 3).padEnd(3);
    const marker = stat === bones.peak ? " \u25b2" : stat === bones.dump ? " \u25bc" : "  ";
    const valStr = String(val).padStart(3);
    const statLine = `${DIM}${label}${NC} ${bar} ${valStr}${marker}`;
    const statVis = 3 + 1 + 10 + 1 + 3 + 2; // label + spaces + bar + val + marker = 20
    lines.push(`${color}\u2502${NC}  ${statLine}${" ".repeat(Math.max(0, innerW - statVis))}${color}\u2502${NC}`);
  }

  // Speech bubble (if reaction)
  if (reaction) {
    lines.push(`${color}\u251c${"╌".repeat(W - 2)}\u2524${NC}`);
    const maxMsg = innerW - 3; // "💬 " prefix (💬 = 2 cols + space)
    const msg = displayWidth(reaction) > maxMsg ? reaction.slice(0, maxMsg - 1) + "\u2026" : reaction;
    const msgPad = Math.max(0, innerW - displayWidth(msg) - 3);
    lines.push(`${color}\u2502${NC}  \ud83d\udcac ${msg}${" ".repeat(msgPad)}${color}\u2502${NC}`);
  }

  // Personality
  if (personality) {
    lines.push(`${color}\u251c${"╌".repeat(W - 2)}\u2524${NC}`);
    const words = personality.split(" ");
    let line = "";
    for (const word of words) {
      if (displayWidth(line) + displayWidth(word) + 1 > innerW) {
        lines.push(`${color}\u2502${NC}  ${DIM}${dpad(line, innerW)}${NC}${color}\u2502${NC}`);
        line = word;
      } else {
        line = line ? `${line} ${word}` : word;
      }
    }
    if (line) {
      lines.push(`${color}\u2502${NC}  ${DIM}${dpad(line, innerW)}${NC}${color}\u2502${NC}`);
    }
  }

  // Bottom border
  lines.push(`${color}\u2570${hr}\u256f${NC}`);

  return lines.join("\n");
}

// ─── Markdown-native render (for MCP tool responses) ───────────────────────
//
// Claude Code's UI doesn't render raw ANSI escape codes properly — it strips
// the ESC byte but leaves "[38;2;...m" as literal text, making the output
// unreadable. This renderer produces pure markdown with unicode rarity dots
// instead of ANSI colors, so it renders cleanly in any MCP client UI.

const RARITY_DOT: Record<Rarity, string> = {
  common:    "\u26AA",  // ⚪ white circle
  uncommon:  "\uD83D\uDFE2",  // 🟢 green circle
  rare:      "\uD83D\uDD35",  // 🔵 blue circle
  epic:      "\uD83D\uDFE3",  // 🟣 purple circle
  legendary: "\uD83D\uDFE1",  // 🟡 yellow circle
};

export function renderCompanionCardMarkdown(
  bones: BuddyBones,
  name: string,
  personality: string,
  reaction?: string,
  frame: number = 0,
  stage: number = 2,
): string {
  const dot = RARITY_DOT[bones.rarity];
  const stars = RARITY_STARS[bones.rarity];
  const shinyEmoji = bones.shinyColor === "red" ? "\uD83D\uDD34" : bones.shinyColor === "yellow" ? "\uD83D\uDFE1" : "\u2728";
  const shiny = bones.shiny ? ` ${shinyEmoji}` : "";
  const artLines = getStageArt(bones, stage, frame);

  const STAT_NAMES: StatName[] = ["DEBUGGING", "PATIENCE", "CHAOS", "WISDOM", "SNARK"];
  const statRows = STAT_NAMES.map((stat) => {
    const val = bones.stats[stat];
    const filled = Math.round(val / 10);
    const bar = "\u2588".repeat(filled) + "\u2591".repeat(10 - filled);
    const marker = stat === bones.peak ? " \u25B2" : stat === bones.dump ? " \u25BC" : "";
    const label = `**${stat.slice(0, 3)}**${stat.slice(3)}`;
    return `| ${label} | ${val}${marker} | \`${bar}\` |`;
  }).join("\n");

  const parts: string[] = [];

  // Header: rarity dot, name, species+rarity, stars, shiny
  parts.push(`### ${dot} ${name} · \`${bones.rarity.toUpperCase()} ${bones.species}\` · ${stars}${shiny}`);
  parts.push("");

  // ASCII art in a code block (preserves monospaced formatting)
  parts.push("```");
  parts.push(artLines.join("\n"));
  parts.push("```");
  parts.push("");

  // Identity line
  parts.push(`**Identity:** eye \`${bones.eye}\` · hat \`${bones.hat}\``);
  parts.push("");

  // Stats table
  parts.push("| Stat | Value | Bar |");
  parts.push("|---|---|---|");
  parts.push(statRows);
  parts.push("");

  // Reaction (if any) — reactions often already contain asterisks
  // for actions like "*blinks slowly*", so render them verbatim to avoid
  // accidentally turning italics into bold.
  if (reaction) {
    parts.push(`\ud83d\udcac ${reaction}`);
    parts.push("");
  }

  // Personality as blockquote
  if (personality) {
    parts.push(`> ${personality}`);
  }

  return parts.join("\n");
}

// ─── Compact status line render ─────────────────────────────────────────────

export function renderStatusLine(
  bones: BuddyBones,
  name: string,
  reaction?: string,
): string {
  const face = SPECIES_ART[bones.species][0][2]?.replace(/\{E\}/g, bones.eye).trim() || "(?)";
  const color = RARITY_COLOR[bones.rarity];
  const stars = RARITY_STARS[bones.rarity];
  const shiny = bones.shiny ? "\u2728" : "";
  const msg = reaction ? ` \u2502 "${reaction}"` : "";
  return `${color}${face}${NC} ${BOLD}${name}${NC} ${shiny}${color}${stars}${NC}${msg}`;
}
