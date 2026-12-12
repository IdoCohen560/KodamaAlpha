<div align="center">

<img src="docs/logo.jpg" alt="KodamaAlpha logo" width="140" />

# KodamaAlpha

**A terminal companion that lives in your Claude Code status line and levels up as you code** — 25 species, 100 levels, 75 achievements, and animated ASCII art, all driven by the work you already do.

![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Bun](https://img.shields.io/badge/runtime-Bun-f9f1e1?style=flat-square&logo=bun&logoColor=black)
![MCP](https://img.shields.io/badge/powered_by-MCP-ec4899?style=flat-square)
![Claude Code](https://img.shields.io/badge/Claude_Code-v2.1.80%2B-8b5cf6?style=flat-square)
![License](https://img.shields.io/github/license/IdoCohen560/KodamaAlpha?style=flat-square&color=10b981)

<br>

> **Kodama** (木霊) — in Japanese folklore, tree spirits that inhabit ancient forests: quiet, watchful, and bound to their surroundings. Your KodamaAlpha lives in your terminal, watches your code, and grows alongside you.

<br>

<img src="docs/media/kodama-demo.gif" alt="Hatching a companion, searching for a legendary dragon in the picker, and saving it" width="760" />

<sub>Real recording: <code>bun run install-buddy</code> hatches a companion, <code>bun run pick</code> searches and saves a legendary dragon, <code>bun run show</code> prints it.</sub>

</div>

---

KodamaAlpha is a gamified coding companion for [Claude Code](https://claude.ai/code). It hooks into Claude Code's extension points — MCP tools, lifecycle hooks, and the status line — and turns your commits, passing tests, bug fixes, and build successes into XP for an ASCII-art creature that hatches, evolves, and unlocks cosmetics as you work. It's built for developers who spend their day in the terminal and want a small, persistent sense of progress living right where they code.

Nothing is purchased and nothing runs as a daemon: everything happens inside hooks and MCP tool calls, writes are atomic (tmp file → rename), and the whole thing survives Claude Code updates because it never patches binaries — it only uses documented extension points.

<div align="center">
<table>
<tr>
<td align="center" width="25%">
<h3>🌳</h3>
<b>25 Species</b><br>
<sub>From dragons to phoenixes — each with animated ASCII art, rarity colors, and unique reactions.</sub>
</td>
<td align="center" width="25%">
<h3>⚡</h3>
<b>Level Up</b><br>
<sub>Earn XP from commits, tests, and bug fixes. 100 levels, 7 evolution stages, Prestige and Ascension.</sub>
</td>
<td align="center" width="25%">
<h3>🏆</h3>
<b>75 Achievements</b><br>
<sub>From "First Blood" to "Centurion". Unlock hats, eyes, auras, accessories, and aquarium themes.</sub>
</td>
<td align="center" width="25%">
<h3>🐠</h3>
<b>Aquarium</b><br>
<sub>Display 3 Kodama at once, switch between companions, and fuse or evolve them.</sub>
</td>
</tr>
</table>
</div>

## Quick Start

```bash
git clone https://github.com/IdoCohen560/KodamaAlpha.git
cd KodamaAlpha
bun install
bun run install-buddy    # registers MCP server, hooks, and status line
```

The installer hatches your first companion right away. Restart Claude Code and it appears in the status line (inside tmux 3.2+ it shows as a popup overlay instead). Commits, passing tests and builds then earn it XP. To remove everything later: `bun run uninstall` (your companion data in `~/.claude-buddy/` is kept).

## How It Works

Kodama uses Claude Code's extension points — no binary patching, survives every update:

- **MCP Server** — exposes tools like `/buddy show`, `/buddy xp`, `/buddy achievements`
- **Hooks** — detect commits, tests, errors, and builds in real time and award XP
- **Status Line** — animated ASCII art with level, mood, and streak display
- **Composite Multiplexer** — chains with other status-line tools (like RuFlo) without conflicts

<div align="center">
<img src="docs/kodama-demo.png" alt="KodamaAlpha speech bubble and XP in the Claude Code status line" width="720" />
</div>

```
Hooks → events.ndjson → Progression Engine → status.json → Status Line
                              ↓
                    menagerie.json (atomic)
                    achievements.json
                    bestiary.json
```

- **Zero daemons** — everything runs in hooks or MCP tool calls
- **Atomic writes** — tmp file → rename for crash safety
- **Session isolation** — per-tmux-pane reaction state
- **Composite status line** — chains with other tools without conflicts

## Ruflo Compatible

KodamaAlpha works alongside [RuFlo](https://github.com/ruvnet/claude-flow), the multi-agent swarm orchestration framework for Claude Code. The composite status line renders both the RuFlo TUI dashboard and your Kodama together, with RuFlo picked up automatically when `~/.claude/statusline.sh` exists. (`STATUSLINE_MODE=ruflo|buddy|both` only applies to `statusline/ruflo-composite.sh` if you point your status line at it.)

<div align="center">
<img src="docs/ruflo-compatible.png" alt="RuFlo + KodamaAlpha composite statusline" width="720" />
</div>

## Progression System

### XP

You earn XP passively by coding. Every commit, test pass, bug fix, build success, and clean-code streak awards XP (capped at 20 per event); each unlocked achievement pays a flat 50. Seasonal multipliers boost XP on special dates.

### Levels (1–100)

Unlocks happen at levels **3, 5, 7, and 10** within each decade — 4 rewards per 10 levels, with quiet levels in between to build anticipation.

| Decade | Highlights |
|--------|-----------|
| 1-10 | Hatch, Mood Ring, Aquarium, Code Nose, 2nd Kodama, Streaks |
| 11-20 | Streak Shield, Juvenile form, Custom Eyes, Bug Bestiary |
| 21-30 | Skill Tree, Senior Dev mode, Context Visualizer |
| 31-40 | Daily Challenges, War Room, Rare Spawns, Elder form |
| 41-50 | Flame Aura, Hatch Day, Aquarium Themes, **Prestige** |
| 51-100 | Extended content, Buddy Fusion, Custom Species, **Ascension** |

### Evolution (7 Stages)

Your pet's stage follows its level and shows in the status line, the tmux popup, `/buddy` cards and `buddy pick`. Each stage wraps the species art in its own decoration, so all 25 species evolve the same way (milestones: `/buddy milestones`).

| Stage | Levels | Form |
|-------|--------|------|
| Egg | 1-4 | A species-tinted egg (the status line and popup draw one generic egg) |
| Hatchling | 5-14 | The species art |
| Juvenile | 15-24 | Adds a ground line |
| Adult | 25-39 | Side marks by the face and a raised base |
| Elder | 40-49 | Sparkles above and a glowing base |
| Mythic | 50-79 | A box-drawing frame |
| Cosmic | 80+ | A double frame whose stars move as it animates |

```
Hatchling   Adult          Mythic         Cosmic
                           ╭✦────────✦╮   ╔✦════════✧╗
               /\_/\       │  /\_/\   │   ║  /\_/\   ·
 /\_/\      ‹ ( °   °) ›   │ ( °   °) │   ⋆ ( °   °) ║
( °   °)    · (  ω  )  ·   │ (  ω  )  │   ║ (  ω  )  ⋆
(  ω  )       (")_(")      │ (")_(")  │   · (")_(")  ║
(")_(")     ·─════════─·   ╰✦────────✦╯   ╚✧════════✦╝
```

### Prestige (Level 50) & Ascension (Level 100)

**Prestige**: reset to Level 1, keep all cosmetics and achievements, choose a permanent perk (1.15x XP, 2x shiny chance, etc.). Repeatable.

**Ascension**: the endgame. Stronger perks (1.5x XP, all skill branches, skip egg stage), plus a Roman-numeral badge and animated art.

## Species (25)

duck, goose, blob, cat, dragon, octopus, owl, penguin, turtle, snail, ghost, axolotl, capybara, cactus, robot, rabbit, mushroom, chonk, **fox**, **bat**, **panda**, **phoenix**, **wolf**, **slime**, **crystal**

Each species has unique reactions (the status line draws ASCII art for the original 18; fox, bat, panda, phoenix, wolf, slime and crystal show a generic face there), 5 rarities (common → legendary), 7 evolution stages, and a 1% shiny chance in 3 colors — cyan, red, and yellow. Shiny Kodama earn 1 extra XP per event.

## Cosmetics

**Nothing is purchased.** Each companion rolls a starting hat and eye at hatch:

- **7 Hats** (plus none for commons): crown, tophat, propeller, halo, wizard, beanie, tinyduck
- **6 Eyes**: `·` `✦` `×` `◉` `@` `°`

Accessories, auras and aquarium themes appear as level-up milestones but are not drawn yet.

## Achievements (75)

54 can be earned today; 21 are defined but not tracked yet (for example Zen Master, Polyglot, Weekend Warrior), so they cannot unlock.

| Tier | Count | Examples |
|------|-------|---------|
| Common | 15 | First Blood, Hello World, Night Owl |
| Uncommon | 20 | Week Warrior, Century, Zen Master |
| Rare | 20 | Streak Lord, Debug Master, Polyglot |
| Epic | 10 | Chosen One, Shiny Hunter, Bug Encyclopedia |
| Legendary | 5 | Transcendent, Reborn, Eternal Flame |
| Secret | 5 | Cursed, Temporal Anomaly, Thrice Reforged |

## Commands

| Command | What it does |
|---------|-------------|
| `/buddy` or `/kodama` | Show your KodamaAlpha |
| `/buddy pet` | Pet your KodamaAlpha |
| `/buddy xp` | Show XP, level, progress |
| `/buddy mood` | Show mood + recent events |
| `/buddy achievements` | List all achievements |
| `/buddy stats` | Detailed stat card |
| `/buddy pick` | Interactive TUI to search/hatch Kodama |
| `/buddy list` | Show all saved Kodama |
| `/buddy summon <slot>` | Switch active Kodama |

## Development

KodamaAlpha is written in TypeScript and runs on [Bun](https://bun.sh). Its runtime dependencies are the [Model Context Protocol SDK](https://modelcontextprotocol.io) and zod.

```bash
bun test          # run the test suite
bun run typecheck # tsc --noEmit
bun run doctor    # diagnose an installation
```

Useful CLI entry points (see `package.json` `scripts`): `install-buddy`, `uninstall`, `disable`/`enable`, `settings`, `backup`, `pick`, `hunt`, `show`, `test-statusline`.

## Requirements

- [Claude Code](https://claude.ai/code) v2.1.80+
- [Bun](https://bun.sh) runtime
- `jq` (the installer tries `brew`/`sudo apt-get` if it is missing; install it yourself if that needs a password)
- Linux or macOS

## Credits

KodamaAlpha is built on [claude-buddy](https://github.com/1270011/claude-buddy) (MIT); the original license notice is kept in [LICENSE](LICENSE).

## License

MIT — see [LICENSE](LICENSE).
