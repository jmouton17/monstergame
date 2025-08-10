import Game from './Game.js';

function init() {
    const game = new Game();
    game.start();
}

window.addEventListener('load', init);
