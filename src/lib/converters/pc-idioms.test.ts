import { test } from "node:test";
import assert from "node:assert/strict";
import { pcTo, toPcRuleFile } from "./pc-idioms";
import { toAhk } from "./ahk";
import { toKanata } from "./kanata";
import { toKeyd } from "./keyd";
import { toKmonad } from "./kmonad";
import { toXremap } from "./xremap";
import type { RuleFile } from "../karabiner";

test("Command + Left/Right become Home/End", () => {
  assert.deepEqual(pcTo({ key_code: "left_arrow", modifiers: ["left_command"] }), { key_code: "home" });
  assert.deepEqual(pcTo({ key_code: "right_arrow", modifiers: { mandatory: ["command"] } }), { key_code: "end" });
});

test("Command + Up/Down become Ctrl + Home/End", () => {
  assert.deepEqual(pcTo({ key_code: "up_arrow", modifiers: ["right_command"] }), {
    key_code: "home",
    modifiers: ["left_control"],
  });
  assert.deepEqual(pcTo({ key_code: "down_arrow", modifiers: ["command"] }), {
    key_code: "end",
    modifiers: ["left_control"],
  });
});

test("Shift is kept, so selection still works", () => {
  assert.deepEqual(pcTo({ key_code: "left_arrow", modifiers: ["left_command", "left_shift"] }), {
    key_code: "home",
    modifiers: ["left_shift"],
  });
});

test("Option + Left/Right become Ctrl + Left/Right", () => {
  assert.deepEqual(pcTo({ key_code: "left_arrow", modifiers: ["left_option"] }), {
    key_code: "left_arrow",
    modifiers: ["left_control"],
  });
});

test("other outputs are left alone", () => {
  const plain = { key_code: "left_arrow" };
  assert.equal(pcTo(plain), plain);
  const cmdC = { key_code: "c", modifiers: ["left_command"] as const };
  assert.equal(pcTo({ ...cmdC, modifiers: [...cmdC.modifiers] }).key_code, "c");
  const shell = { shell_command: "open -a Terminal" };
  assert.equal(pcTo(shell), shell);
});

const homeRule: RuleFile = {
  fileName: "home.json",
  title: "home",
  raw: "{}",
  rules: [
    {
      description: "home",
      manipulators: [
        {
          type: "basic",
          from: { key_code: "u", modifiers: { mandatory: ["left_command"], optional: ["any"] } },
          to: [{ key_code: "left_arrow", modifiers: ["left_command"] }],
        },
      ],
    },
  ],
};

test("every PC target sends Home, not Win/Meta + Left", () => {
  const pc = toPcRuleFile(homeRule);
  assert.match(toAhk(pc), /<#u:: Send "\{Home\}"/);
  assert.match(toKanata(pc), /\bhome\b/);
  assert.doesNotMatch(toKanata(pc), /multi lmet left/);
  assert.match(toKeyd(pc), /u = home/);
  assert.match(toXremap(pc), /Super-u: Home/);
  assert.match(toKmonad(pc), /\bhome\b/);
  assert.doesNotMatch(toKmonad(pc), /tap-macro lmet/);
});
