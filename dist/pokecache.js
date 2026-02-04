export class Cache {
    #cache = new Map();
    #reapIntervalId = undefined;
    #interval;
    constructor(interval) {
        this.#interval = interval;
        this.#startReapLoop();
    }
    // Add a value to the cache
    add(key, val) {
        const entry = {
            createdAt: Date.now(),
            val,
        };
        this.#cache.set(key, entry);
    }
    // Get a value from the cache
    get(key) {
        const entry = this.#cache.get(key);
        if (!entry)
            return undefined;
        console.log(`Cache hit for key: ${key}`);
        return entry.val;
    }
    // Remove expired entries
    #reap() {
        const now = Date.now();
        for (const [key, entry] of this.#cache.entries()) {
            if (now - entry.createdAt > this.#interval) {
                this.#cache.delete(key);
                console.log(`Cache expired for key: ${key}`);
            }
        }
    }
    // Start the automatic reap loop
    #startReapLoop() {
        this.#reapIntervalId = setInterval(() => this.#reap(), this.#interval);
    }
    // Stop the automatic reap loop
    stopReapLoop() {
        if (this.#reapIntervalId) {
            clearInterval(this.#reapIntervalId);
            this.#reapIntervalId = undefined;
        }
    }
    // For testing: force immediate reaping
    reapNow() {
        this.#reap();
    }
}
