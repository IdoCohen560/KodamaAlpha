import { expect, test } from "bun:test";
import { isOurCommand, stripOurHooks } from "./owned.ts";

test("recognises our commands in a renamed clone, not other tools", () => {
  expect(isOurCommand("/home/u/KodamaAlpha/hooks/react.sh")).toBe(true);
  expect(isOurCommand("/x/KodamaAlpha/popup/popup-manager.sh start")).toBe(true);
  expect(isOurCommand("/x/KodamaAlpha/statusline/composite-status.sh")).toBe(true);
  expect(isOurCommand("/old/claude-buddy/hooks/react.sh")).toBe(true);
  expect(isOurCommand("/home/u/.claude/statusline.sh")).toBe(false);
  expect(isOurCommand("/home/u/other/hooks/lint.sh")).toBe(false);
  expect(isOurCommand(undefined)).toBe(false);
});

test("stripOurHooks removes ours from every hook type and keeps the rest", () => {
  const foreign = { hooks: [{ type: "command", command: "/x/lint.sh" }] };
  const ours = (p: string) => ({ hooks: [{ type: "command", command: `/x/KodamaAlpha/${p}` }] });
  const settings: any = {
    hooks: {
      PostToolUse: [ours("hooks/react.sh"), foreign],
      UserPromptSubmit: [ours("hooks/name-react.sh"), ours("hooks/session-track.sh")],
    },
  };
  expect(stripOurHooks(settings).sort()).toEqual(["PostToolUse", "UserPromptSubmit"]);
  expect(settings.hooks).toEqual({ PostToolUse: [foreign] });
});
