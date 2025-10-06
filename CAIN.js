import { CAIN } from "./modules/config.js";

Hooks.once("init", async () => {
    console.log("CAIN | Initalizing CAIN Core System");

    // Setting up the Global Configuration Object
    CONFIG.CAIN = CAIN;
    CONFIG.INIT = true;

    // Load all Partial-Handleber Files
    preloadHandlebarsTemplates();

    // Register Additional Handlebar Helpers
    registerHandlebarsHelpers();
});

Hooks.once("ready", async () => {
    // Finished Initalization Phase and release lock
    CONFIG.INIT = false;

    // Only execute when run as Gamemaster
    if(!Gamepad.user.isGM) return;
});

function preloadHandlebarsTemplates() {
    const templatePaths = [
        // "systems/CAIN/templates/partials/template.hbs",
    ];

    return loadTemplates(templatePaths);
};

function registerHandlebarsHelpers() {
    Handlebars.registerHelper("isEqual", function(n1, n2) { return (n1 === n2)});
    Handlebars.registerHelper("isEqualOrGreater", function(n1, n2) { return (n1 >= n2)});
};