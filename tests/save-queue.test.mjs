import { test } from "node:test";
import assert from "node:assert/strict";
import { saveQueue } from "../src/state/save-queue.js";

function setup(t) {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const write = t.mock.fn(), pending = t.mock.fn();
  const queue = saveQueue(write, pending);
  return { queue, tick: ms => t.mock.timers.tick(ms),
    writes: () => write.mock.callCount(), starts: () => pending.mock.callCount() };
}

test("A burst writes once after the last edit", t => {
  const { queue, tick, writes, starts } = setup(t);
  for (let i = 0; i < 20; i++) {
    queue.draft();
    tick(15);
  }
  assert.equal(starts(), 1);
  tick(144);
  assert.equal(writes(), 0);
  tick(1);
  assert.equal(writes(), 1);
  assert.equal(queue.waiting, false);
  tick(800);
  assert.equal(writes(), 1);
});

test("Continuous typing reaches a checkpoint at 800 ms", t => {
  const { queue, tick, writes } = setup(t);
  for (let i = 0; i < 8; i++) {
    queue.draft();
    assert.equal(writes(), 0);
    tick(100);
  }
  assert.equal(writes(), 1);
  queue.draft();
  tick(160);
  assert.equal(writes(), 2);
});

test("Leaving the editor flushes once and a win commits immediately", t => {
  const { queue, tick, writes } = setup(t);
  queue.draft();
  queue.flush();
  queue.flush();
  assert.equal(writes(), 1);
  queue.draft();
  queue.persist();
  assert.equal(writes(), 2);
  tick(1000);
  assert.equal(writes(), 2);
});

test("Reset and import discard earlier callbacks", t => {
  const { queue, tick, writes } = setup(t);
  queue.draft();
  queue.discard();
  queue.flush();
  tick(1000);
  assert.equal(writes(), 0);
  queue.draft();
  tick(160);
  assert.equal(writes(), 1);
});
