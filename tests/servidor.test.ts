import { test } from "node:test";
import assert from "node:assert/strict";
import { makeServer } from "../src/servidor.ts";

test("health, demo and page respond", async () => {
  const server = makeServer();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address() as { port: number };
  try {
    const health = await (await fetch("http://127.0.0.1:" + addr.port + "/api/health")).json() as any;
    assert.equal(health.ok, true);
    assert.equal(health.agente, "ara1877");
    assert.equal(health.porta, 18770);
    const demo = await (await fetch("http://127.0.0.1:" + addr.port + "/api/demo")).json() as any;
    assert.ok(Array.isArray(demo.items));
    const page = await (await fetch("http://127.0.0.1:" + addr.port + "/")).text();
    assert.ok(page.includes("data-lang"));
  } finally { server.close(); }
});
