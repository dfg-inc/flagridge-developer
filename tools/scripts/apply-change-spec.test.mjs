import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { applyOneChange } from "../../plugins/developer/tools/lib/apply-change-spec.mjs";

const dirs = [];
afterEach(() => {
  while (dirs.length) rmSync(dirs.pop(), { recursive: true, force: true });
});

function product(content) {
  const root = mkdtempSync(join(tmpdir(), "acs-"));
  dirs.push(root);
  writeFileSync(join(root, "price.test.js"), content);
  return root;
}

describe("applyOneChange edit takes the replacement literally", () => {
  it.each([
    ["$$", "cost: $$5"],
    ["$&", "a $& b"],
    ["$1", "x $1 y"],
    ["$`", "p $` q"],
    ["$'", "p $' q"],
  ])("keeps %s unchanged in the written file", (_name, replacement) => {
    const root = product("before MARK after\n");
    const r = applyOneChange(root, { file: "price.test.js", match: "MARK", replace: replacement });
    expect(r.status).toBe("applied");
    expect(readFileSync(join(root, "price.test.js"), "utf8")).toBe(`before ${replacement} after\n`);
  });
});
