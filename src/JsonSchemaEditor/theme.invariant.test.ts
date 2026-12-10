import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// KAN-7235: the editor takes its colours from the host app's AntD theme; a typed hex would ignore it.
// whoops.tsx is an illustration, not themed chrome.
function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return files(path);
    return /\.tsx?$/.test(name) && !name.includes(".test.") && name !== "whoops.tsx" ? [path] : [];
  });
}

describe("editor colours", () => {
  it("types no raw colour outside the illustration", () => {
    const offenders = files(__dirname).flatMap((path) =>
      (readFileSync(path, "utf8").match(/#[0-9a-fA-F]{3,8}\b|rgba?\(/g) ?? []).map((m) => `${path}: ${m}`),
    );
    expect(offenders).toEqual([]);
  });
});
