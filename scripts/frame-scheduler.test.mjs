import assert from 'node:assert/strict';
import { test } from 'node:test';
import { frameScheduler } from '../src/utils/frameScheduler.ts';

test('one animation frame, repeat safely, and cancel on cleanup', () => {
    const callbacks = new Map();
    let nextId = 0;
    globalThis.requestAnimationFrame = callback => {
        callbacks.set(++nextId, callback);
        return nextId;
    };
    globalThis.cancelAnimationFrame = id => callbacks.delete(id);
    const times = [];
    const frame = frameScheduler(time => {
        times.push(time);
        frame.schedule();
    });

    frame.schedule();
    frame.schedule();
    assert.equal(callbacks.size, 1);
    assert.equal(frame.pending, true);

    const [id, callback] = callbacks.entries().next().value;
    callbacks.delete(id);
    callback(42);
    assert.deepEqual(times, [42]);
    assert.equal(callbacks.size, 1);

    frame.cancel();
    assert.equal(frame.pending, false);
    assert.equal(callbacks.size, 0);
});
