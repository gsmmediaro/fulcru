import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import test from "node:test";
import { fileURLToPath } from "node:url";

const cli = fileURLToPath(new URL("../bin/fulcru.mjs", import.meta.url));

test("an invalid report section lists the choices before any API call", () => {
  const result = spawnSync(process.execPath, [cli, "report", "overvieww", "--json"], {
    encoding: "utf8",
    env: { FULCRU_ENDPOINT: "invalid:" },
  });
  assert.equal(result.status, 1);
  assert.equal(result.stdout, "");
  assert.match(result.stderr, /overview, competitors, sources, mentions, prompts/);
});
