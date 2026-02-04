import { cleanInput } from "./replUtils.js";
export async function startREPL(state) {
    state.rl.prompt();
    state.rl.on("line", async (input) => {
        const words = cleanInput(input);
        if (words.length === 0) {
            state.rl.prompt();
            return;
        }
        const commandName = words[0];
        const args = words.slice(1); // everything after the command
        const command = state.commands[commandName];
        if (command) {
            try {
                await command.callback(state, ...args); // <-- pass args here
            }
            catch (err) {
                console.error("Error executing command:", err);
            }
        }
        else {
            console.log("Unknown command");
        }
        state.rl.prompt();
    });
}
