export async function commandMapBack(state) {
    if (!state.prevLocationsURL) {
        console.log("You're on the first page");
        return;
    }
    try {
        const data = await state.pokeapi.fetchLocations(state.prevLocationsURL);
        state.nextLocationsURL = data.next ?? undefined;
        state.prevLocationsURL = data.previous ?? undefined;
        for (const loc of data.results) {
            console.log(loc.name);
        }
    }
    catch (err) {
        console.error("Failed to fetch previous locations:", err);
    }
}
