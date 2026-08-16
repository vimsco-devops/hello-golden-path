const test = require("node:test");
const assert = require("node:assert");
const request = require("supertest");
const { createApp } = require("../src/app");

const app = createApp();

test("GET /healthz returns 200 ok", async () => {
  const res = await request(app).get("/healthz");
  assert.strictEqual(res.status, 200);
  assert.strictEqual(res.body.status, "ok");
});

test("GET /ready returns 200 ready", async () => {
  const res = await request(app).get("/ready");
  assert.strictEqual(res.status, 200);
  assert.strictEqual(res.body.status, "ready");
});

test("GET /api/hello returns the golden path greeting", async () => {
  const res = await request(app).get("/api/hello");
  assert.strictEqual(res.status, 200);
  assert.strictEqual(res.body.message, "hello from the golden path");
});
