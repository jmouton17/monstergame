# Creature RPG Engine

A mod-friendly, Pokémon-style RPG engine built with HTML5 Canvas and vanilla JavaScript. This project is designed to run in any modern browser without a backend server.

**Note**: This repository does not include any assets (images or audio). You will need to provide your own royalty-free assets to run the game. The code includes placeholder paths for these assets in the `/assets` directory.

## Features

- **Pixel Art Aesthetics**: 160x144 logical resolution with nearest-neighbor scaling for a retro feel.
- **Game Boy Style**: A classic 4-color green palette.
- **Keyboard, Gamepad & Touch Support**: Play with your preferred input method.
- **Tile-Based World**: Explore maps made with the Tiled Map Editor.
- **Random Encounters**: Battle wild creatures in tall grass.
- **Turn-Based Battles**: A classic battle system with a menu (Fight, Bag, Team, Run).
- **Module-Driven Data**: Easily add new creatures, moves, and maps by creating JavaScript modules.
- **Save/Load**: Your progress is saved automatically to your browser's `localStorage`.
- **Debug Mode**: A built-in debug mode for easier development and testing.

## How to Run

1.  Clone this repository to your local machine.
2.  Provide your own assets (see note above).
3.  Open the `index.html` file in a modern web browser (e.g., Chrome, Firefox, Safari).

## Controls

-   **WASD / Arrow Keys**: Move your character.
-   **E / Space**: Interact with objects and people.
-   **Enter / Space**: Confirm a selection in a menu.
-   **Escape**: Open the main menu or go back.
-   **H**: Help (Not yet implemented).

## How to Add New Content

This engine is designed to be easily moddable. All game data is stored as JavaScript modules in the `/data` directory.

### Adding a New Creature

1.  Create a new JS module in `/data/creatures/`, for example, `mynewcreature.js`.
2.  This file should export a default object with the creature's data. Follow the structure of the existing creature files (e.g., `flameling.js`).
3.  The `id` must be unique.
4.  Open `/data/creatures.js` and import your new creature module. Then, add it to the `creatures` object.
5.  Add the creature's sprite images (front and back) to `/assets/sprites/creatures/`.

### Adding a New Move

1.  Create a new JS module in `/data/moves/`, for example, `mynewmove.js`.
2.  This file should export a default object with the move's data. Follow the structure of the existing move files (e.g., `scratch.js`).
3.  The `id` must be unique.
4.  Open `/data/moves.js` and import your new move module. Then, add it to the `moves` object.

### Adding a New Map

1.  Maps are created using the [Tiled Map Editor](https://www.mapeditor.org/).
2.  Create a new map and save it as a JSON file.
3.  Convert the JSON file into a JS module that exports the map data as a default object. Place this file in `/data/maps/`.
4.  To load your new map, you will need to edit the game's source code (e.g., in `Game.js`).

## Known Issues and Future Work

- **No Assets**: The game currently has no visual or audio assets. All rendering is done with colored rectangles.
- **No Gamepad/Touch Support**: The game only supports keyboard controls at the moment.
- **Incomplete Features**: Some features like the 'Bag' in battle and some menu options are not yet implemented.

## Contributing

This project is open to contributions. Feel free to fork the repository, make your changes, and submit a pull request. Please try to follow the existing code style.
