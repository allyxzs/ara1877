import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PAGE } from "../src/pagina.ts";

function keys(code: string): Set<string> {
  const m = PAGE.match(new RegExp(code + ":\\{([^}]*)\\}"));
  assert.ok(m, code);
  return new Set([...m[1].matchAll(/(\w+):"/g)].map((x) => x[1]));
}
test("EN/PT/ES dictionaries share identical keys", () => {
  assert.deepEqual(keys("pt"), keys("en"));
  assert.deepEqual(keys("es"), keys("en"));
});
test("selector, saved preference, English default", () => {
  assert.ok(PAGE.includes('data-lang="pt"'));
  assert.ok(PAGE.includes("localStorage"));
  assert.ok(PAGE.includes('||"en"'));
});
test("three READMEs exist and link each other", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const txt = readFileSync(new URL("../" + f, import.meta.url), "utf-8");
    for (const other of ["README.md", "README.pt-BR.md", "README.es.md"]) assert.ok(txt.includes(other), f + " -> " + other);
  }
});
