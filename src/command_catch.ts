import type { State } from "./state.js";

export async function commandCatch(state: State, ...args: string[]) {
  if (args.length === 0) {
    console.log("Please provide a Pokemon to catch.");
    return;
  }

  const pokemonName = args[0].toLowerCase();
  console.log(`Throwing a Pokeball at ${pokemonName}...`);

  try {
    const pokemon = await state.pokeapi.fetchPokemon(pokemonName);

    // Determine catch chance: baseExp / 200, capped at 0.9
    const baseExp = pokemon.base_experience ?? 50;
    const chance = Math.min(0.9, 1 - baseExp / 200);

    if (Math.random() < chance) {
      console.log(`${pokemonName} was caught!`);
      state.pokedex[pokemonName] = pokemon;
    } else {
      console.log(`${pokemonName} escaped!`);
    }
  } catch (err) {
    console.error(`Failed to catch ${pokemonName}:`, err);
  }
}
