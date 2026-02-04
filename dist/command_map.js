export async function commandMap(state) {
    try {
        const data = await state.pokeapi.fetchLocations(state.nextLocationsURL);
        state.nextLocationsURL = data.next ?? undefined;
        state.prevLocationsURL = data.previous ?? undefined;
        for (const loc of data.results) {
            console.log(loc.name);
        }
    }
    catch (err) {
        console.error("Failed to fetch locations:", err);
    }
}
