import Input from './Input.js';
import AssetLoader from './AssetLoader.js';
import Map from './Map.js';
import Player from './Player.js';
import Camera from './Camera.js';
import NPC from './NPC.js';
import Dialog from './Dialog.js';
import Battle from './Battle.js';
import Menu from './Menu.js';
import TitleScreen from './TitleScreen.js';
import Sound from './Sound.js';
import SaveGame from './SaveGame.js';
import creatures from '../data/creatures.js';
import labMap from '../data/maps/lab.js';
import townMap from '../data/maps/town.js';

const maps = {
    lab: labMap,
    town: townMap,
};

class Game {
    constructor() {
        this.debug = true; // Set to false for release
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.gameState = 'title'; // aTssible states: 'title', 'overworld', 'battle', 'menu'
        this.lastTime = 0;

        this.input = new Input();
        this.assetLoader = new AssetLoader();
        this.sound = new Sound();
        this.map = new Map(maps.lab);
        this.playerTeam = [];
        this.player = new Player(5, 5, this.input, this.map, this.onEnterGrass.bind(this), this.onWarp.bind(this), this.debug);
        this.camera = new Camera(this.canvas, this.player);
        this.dialog = new Dialog();
        this.battle = null;
        this.menu = new Menu(this, this.input, this.playerTeam);
        this.titleScreen = new TitleScreen(this.input);
        this.encounterCooldown = 0;
        this.starterSelection = {
            options: ['flameling', 'aquatini', 'leafie'],
            selected: 0,
        };

        this.npcs = [
            new NPC(3, 3, 'Hello! Welcome to the world of creatures! Please choose your first partner.', 'prof_jake'),
        ];

        // Bind 'this' to the game loop function
        this.gameLoop = this.gameLoop.bind(this);
    }

    start() {
        console.log('Game started!');
        this.gameLoop();
    }

    gameLoop(timestamp) {
        const deltaTime = timestamp - this.lastTime;
        this.lastTime = timestamp;

        this.update(deltaTime);
        this.draw();

        requestAnimationFrame(this.gameLoop);
    }

    update(deltaTime) {
        this.input.update();
        if (this.encounterCooldown > 0) {
            this.encounterCooldown -= deltaTime;
        }

        if (this.gameState !== 'title' && this.dialog.isActive) {
            if (this.input.isKeyPressed('e') || this.input.isKeyPressed(' ')) {
                this.dialog.hide();
                this.sound.playSfx('select');
            }
            return; // Don't update anything else while dialog is active
        }

        if (this.gameState !== 'title' && this.input.isKeyPressed('escape')) {
            this.sound.playSfx('back');
            if (this.gameState === 'overworld') {
                this.gameState = 'menu';
                this.menu.isActive = true;
            } else if (this.gameState === 'menu') {
                this.gameState = 'overworld';
                this.menu.isActive = false;
            }
        }

        // State-based update logic
        switch (this.gameState) {
            case 'title':
                this.titleScreen.update();
                if (this.input.isKeyPressed('e') || this.input.isKeyPressed(' ')) {
                    this.sound.playSfx('select');
                    const selection = this.titleScreen.options[this.titleScreen.selected];
                    if (selection === 'New Game') {
                        this.newGame();
                    } else if (selection === 'Continue') {
                        this.loadGame();
                    }
                }
                break;
            case 'starter_selection':
                if (this.dialog.isActive) {
                    if (this.input.isKeyPressed('e') || this.input.isKeyPressed(' ')) {
                        this.dialog.hide();
                    }
                    return;
                }
                if (this.input.isKeyPressed('ArrowRight')) {
                    this.starterSelection.selected = (this.starterSelection.selected + 1) % this.starterSelection.options.length;
                } else if (this.input.isKeyPressed('ArrowLeft')) {
                    this.starterSelection.selected = (this.starterSelection.selected - 1 + this.starterSelection.options.length) % this.starterSelection.options.length;
                } else if (this.input.isKeyPressed('e') || this.input.isKeyPressed(' ')) {
                    const selectedCreatureId = this.starterSelection.options[this.starterSelection.selected];
                    this.playerTeam = [{ ...creatures[selectedCreatureId], hp: creatures[selectedCreatureId].stats.hp }];
                    this.menu.playerTeam = this.playerTeam;
                    this.npcs.find(npc => npc.id === 'prof_jake').message = 'A wise choice!';
                    this.gameState = 'overworld';
                }
                break;
            case 'overworld':
                this.player.update(deltaTime);
                this.camera.update();
                this.checkInteractions();
                if (this.debug && this.input.isKeyPressed('p')) {
                    this.startBattle();
                }
                break;
            case 'battle':
                this.battle.update();
                break;
            case 'menu':
                this.menu.update();
                break;
        }
    }

    onEnterGrass() {
        if (this.encounterCooldown <= 0) {
            if (Math.random() < 0.1) {
                this.startBattle();
            }
        }
    }

    onWarp() {
        if (this.map.mapData === maps.lab) {
            this.map = new Map(maps.town);
            this.player.map = this.map;
            this.player.x = 10;
            this.player.y = 13;
        }
    }

    startBattle() {
        this.sound.stopMusic();
        this.sound.playMusic('battle');
        const opponentId = Object.keys(creatures).filter(id => id !== this.playerTeam[0].id)[Math.floor(Math.random() * 2)];
        const opponent = { ...creatures[opponentId], hp: creatures[opponentId].stats.hp };

        this.battle = new Battle(this.playerTeam, opponent, this.input, (win) => {
            this.gameState = 'overworld';
            this.battle = null;
            this.encounterCooldown = 3000; // 3 second cooldown
            this.sound.stopMusic();
            this.sound.playMusic('overworld');
            // We could do something with the `win` variable here, like give exp
        });
        this.battle.start();
        this.gameState = 'battle';
    }

    checkInteractions() {
        if (this.input.isKeyPressed('e') || this.input.isKeyPressed(' ')) {
            // Check for NPC interaction
            for (const npc of this.npcs) {
                const dx = Math.abs(this.player.x - npc.x);
                const dy = Math.abs(this.player.y - npc.y);
                if (dx <= 1 && dy <= 1) {
                    if (npc.id === 'prof_jake' && this.playerTeam.length === 0) {
                        this.dialog.show(npc.message);
                        this.gameState = 'starter_selection';
                    } else {
                        this.dialog.show(npc.message);
                    }
                    this.sound.playSfx('select');
                    break;
                }
            }
        }
    }

    newGame() {
        this.playerTeam = [];
        this.player.x = 5;
        this.player.y = 5;
        this.gameState = 'overworld';
        this.sound.playMusic('overworld');
    }

    saveGame() {
        const saveData = {
            player: {
                x: this.player.x,
                y: this.player.y,
            },
            playerTeam: this.playerTeam,
        };
        if (SaveGame.save(saveData)) {
            this.dialog.show('Game saved!');
        } else {
            this.dialog.show('Failed to save game.');
        }
    }

    loadGame() {
        const saveData = SaveGame.load();
        if (saveData) {
            this.player.x = saveData.player.x;
            this.player.y = saveData.player.y;
            this.playerTeam = saveData.playerTeam;
            this.menu.playerTeam = this.playerTeam; // Update menu's reference
            this.gameState = 'overworld';
            this.sound.playMusic('overworld');
        } else {
            this.dialog.show('No save data found.');
        }
    }

    draw() {
        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Green background
        this.ctx.fillStyle = '#9bbc0f';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // State-based drawing logic
        switch (this.gameState) {
            case 'title':
                this.titleScreen.draw(this.ctx);
                break;
            case 'starter_selection':
                this.drawStarterSelection();
                break;
            case 'overworld':
                this.camera.apply();
                this.map.draw(this.ctx);
                this.player.draw(this.ctx);
                for (const npc of this.npcs) {
                    npc.draw(this.ctx);
                }
                this.camera.release();
                this.dialog.draw(this.ctx, this.canvas);
                break;
            case 'battle':
                this.battle.draw(this.ctx);
                break;
            case 'menu':
                // Draw overworld and then menu on top
                this.camera.apply();
                this.map.draw(this.ctx);
                this.player.draw(this.ctx);
                for (const npc of this.npcs) {
                    npc.draw(this.ctx);
                }
                this.camera.release();
                this.menu.draw(this.ctx);
                break;
        }
    }

    drawStarterSelection() {
        this.camera.apply();
        this.map.draw(this.ctx);
        this.player.draw(this.ctx);
        for (const npc of this.npcs) {
            npc.draw(this.ctx);
        }
        this.camera.release();
        this.dialog.draw(this.ctx, this.canvas);

        // Draw selection box
        const boxWidth = 120;
        const boxHeight = 50;
        const boxX = (160 - boxWidth) / 2;
        const boxY = 20;
        this.ctx.fillStyle = 'white';
        this.ctx.fillRect(boxX, boxY, boxWidth, boxHeight);
        this.ctx.strokeRect(boxX, boxY, boxWidth, boxHeight);

        for (let i = 0; i < this.starterSelection.options.length; i++) {
            const creatureId = this.starterSelection.options[i];
            const creature = creatures[creatureId];
            const creatureX = boxX + 10 + i * 40;
            const creatureY = boxY + 10;

            // Placeholder for creature sprite
            this.ctx.fillStyle = 'gray';
            this.ctx.fillRect(creatureX, creatureY, 16, 16);

            if (i === this.starterSelection.selected) {
                this.ctx.strokeStyle = 'blue';
                this.ctx.strokeRect(creatureX - 2, creatureY - 2, 20, 20);
            }
            this.ctx.fillStyle = 'black';
            this.ctx.fillText(creature.name, creatureX - 5, creatureY + 25);
        }
    }
}

export default Game;
