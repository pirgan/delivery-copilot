import { test } from "node:test";
import assert from "node:assert/strict";
import { loadTickets } from "../src/lib/data.js";

test("sample data loads", async () => {
  const tickets = await loadTickets();
  assert.equal(tickets.length, 24);
});
