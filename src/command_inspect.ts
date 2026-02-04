import type { State } from "./state.js";

export async function commandInspect(state: State, ...args: string[]) {
  if (args.length === 0) {
    console.log("Please provide a Pokemon to inspect.");
    return;
  }

  const pokemonName = args[0].toLowerCase();

  const pokemon = state.pokedex[pokemonName];
  if (!pokemon) {
    console.log("You have not caught that Pokemon");
    return;
  }

  // Print Pokemon details
  console.log(`Name: ${pokemon.name}`);
  console.log(`Height: ${pokemon.height}`);
  console.log(`Weight: ${pokemon.weight}`);

  console.log("Stats:");
  for (const stat of pokemon.stats) {
    console.log(`  -${stat.stat.name}: ${stat.base_stat}`);
  }

  console.log("Types:");
  for (const type of pokemon.types) {
    console.log(`  - ${type.type.name}`);
  }
}