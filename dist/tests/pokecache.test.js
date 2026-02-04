import { test, expect } from "vitest";
import { Cache } from "../pokecache.js";
test.concurrent.each([
    {
        key: "https://example.com",
        val: "testdata",
        interval: 500, // 0.5 second
    },
    {
        key: "https://example.com/path",
        val: "moretestdata",
        interval: 1000, // 1 second
    },
])("Cache stores and expires entries after $interval ms", async ({ key, val, interval }) => {
    const cache = new Cache(interval);
    // Add to cache
    cache.add(key, val);
    // Immediately retrieve
    const cached = cache.get(key);
    expect(cached).toBe(val);
    // Wait for the interval + small buffer
    await new Promise((resolve) => setTimeout(resolve, interval + 50));
    // Manually reap to ensure deterministic test
    cache.reapNow();
    // Should now be expired
    const expired = cache.get(key);
    expect(expired).toBe(undefined);
    // Stop reap loop to clean up
    cache.stopReapLoop();
});
