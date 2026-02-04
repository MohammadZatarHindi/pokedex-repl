import { Cache } from "./pokecache.js";
// Create a cache instance for all PokeAPI requests
const cache = new Cache(5 * 60 * 1000); // 5 minutes expiry
export class PokeAPI {
    static baseURL = "https://pokeapi.co/api/v2";
    // Existing cached fetchLocations
    async fetchLocations(pageURL) {
        const url = pageURL ?? `${PokeAPI.baseURL}/location-area?limit=20`;
        const cached = cache.get(url);
        if (cached) {
            console.log("Cache hit for:", url);
            return cached;
        }
        console.log("Fetching from API:", url);
        const res = await fetch(url);
        if (!res.ok)
            throw new Error("Failed to fetch location areas");
        const data = await res.json();
        cache.add(url, data);
        return data;
    }
    // New method to fetch a location area by name (for explore)
    async fetchLocationArea(areaName) {
        const url = `${PokeAPI.baseURL}/location-area/${areaName}`;
        // Check cache first
        const cached = cache.get(url);
        if (cached) {
            console.log("Cache hit for:", url);
            return cached;
        }
        // Fetch from API
        console.log("Fetching from API:", url);
        const res = await fetch(url);
        if (!res.ok)
            throw new Error(`Failed to fetch location area: ${areaName}`);
        const data = await res.json();
        // Add to cache
        cache.add(url, data);
        return data;
    }
    // Fetch a single Pokemon by name
    async fetchPokemon(pokemonName) {
        const url = `${PokeAPI.baseURL}/pokemon/${pokemonName.toLowerCase()}`;
        // Check cache first
        const cached = cache.get(url);
        if (cached) {
            console.log("Cache hit for:", url);
            return cached;
        }
        console.log("Fetching from API:", url);
        const res = await fetch(url);
        if (!res.ok)
            throw new Error(`Failed to fetch pokemon: ${pokemonName}`);
        const data = await res.json();
        cache.add(url, data);
        return data;
    }
}
