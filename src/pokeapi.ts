import { Cache, CacheEntry } from "./pokecache.js";

export type ShallowLocation = {
  name: string;
  url: string;
};

export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: ShallowLocation[];
};

// Create a cache instance for all PokeAPI requests
const cache = new Cache(5 * 60 * 1000); // 5 minutes expiry

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";

  // Existing cached fetchLocations
  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL ?? `${PokeAPI.baseURL}/location-area?limit=20`;

    const cached = cache.get<ShallowLocations>(url);
    if (cached) {
      console.log("Cache hit for:", url);
      return cached;
    }

    console.log("Fetching from API:", url);
    const res = await fetch(url);
    if (!res.ok) throw new Error("Failed to fetch location areas");

    const data: ShallowLocations = await res.json();
    cache.add(url, data);
    return data;
  }

  // New method to fetch a location area by name (for explore)
  async fetchLocationArea(areaName: string) {
    const url = `${PokeAPI.baseURL}/location-area/${areaName}`;

    // Check cache first
    const cached = cache.get<any>(url);
    if (cached) {
      console.log("Cache hit for:", url);
      return cached;
    }

    // Fetch from API
    console.log("Fetching from API:", url);
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Failed to fetch location area: ${areaName}`);

    const data = await res.json();

    // Add to cache
    cache.add(url, data);

    return data;
  }
  
  // Fetch a single Pokemon by name
	async fetchPokemon(pokemonName: string) {
	  const url = `${PokeAPI.baseURL}/pokemon/${pokemonName.toLowerCase()}`;

	  // Check cache first
	  const cached = cache.get<any>(url);
	  if (cached) {
		console.log("Cache hit for:", url);
		return cached;
	  }

	  console.log("Fetching from API:", url);
	  const res = await fetch(url);
	  if (!res.ok) throw new Error(`Failed to fetch pokemon: ${pokemonName}`);

	  const data = await res.json();
	  cache.add(url, data);
	  return data;
	}
}

