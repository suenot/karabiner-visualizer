import type { Modifier, RuleFile, ToSpec } from "../karabiner";

// Karabiner rules are written for macOS, where text navigation uses
// Command or Option plus an arrow. Linux and Windows use the Home and End
// keys and Ctrl for the same moves, and Win + arrow there snaps windows.
// Ports translate these outputs so a rule does the same job on a PC.

const COMMAND = new Set<Modifier>(["command", "left_command", "right_command"]);
const OPTION = new Set<Modifier>(["option", "left_option", "right_option"]);

const COMMAND_ARROW: Record<string, { key: string; mods: Modifier[] }> = {
  left_arrow: { key: "home", mods: [] },
  right_arrow: { key: "end", mods: [] },
  up_arrow: { key: "home", mods: ["left_control"] },
  down_arrow: { key: "end", mods: ["left_control"] },
};

const OPTION_ARROW = new Set(["left_arrow", "right_arrow"]);

function toModifiers(t: ToSpec): Modifier[] {
  if (Array.isArray(t.modifiers)) return t.modifiers;
  return t.modifiers?.mandatory ?? [];
}

function withModifiers(t: ToSpec, key: string, mods: Modifier[]): ToSpec {
  const out: ToSpec = { ...t, key_code: key };
  const unique = [...new Set(mods)];
  if (unique.length > 0) out.modifiers = unique;
  else delete out.modifiers;
  return out;
}

/** Translate one macOS text-navigation output into its PC equivalent. */
export function pcTo(t: ToSpec): ToSpec {
  if (!t.key_code) return t;
  const mods = toModifiers(t);
  const hasCommand = mods.some((m) => COMMAND.has(m));
  const hasOption = mods.some((m) => OPTION.has(m));
  const rest = mods.filter((m) => !COMMAND.has(m) && !OPTION.has(m));

  const commandArrow = COMMAND_ARROW[t.key_code];
  if (hasCommand && !hasOption && commandArrow) {
    return withModifiers(t, commandArrow.key, [...commandArrow.mods, ...rest]);
  }
  if (hasOption && !hasCommand && OPTION_ARROW.has(t.key_code)) {
    return withModifiers(t, t.key_code, ["left_control", ...rest]);
  }
  return t;
}

/** Apply pcTo to every output of every manipulator in a rule file. */
export function toPcRuleFile(file: RuleFile): RuleFile {
  return {
    ...file,
    rules: file.rules.map((r) => ({
      ...r,
      manipulators: r.manipulators.map((m) => ({
        ...m,
        ...(m.to ? { to: m.to.map(pcTo) } : {}),
        ...(m.to_if_alone ? { to_if_alone: m.to_if_alone.map(pcTo) } : {}),
      })),
    })),
  };
}
