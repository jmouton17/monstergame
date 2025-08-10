import creatures from '../data/creatures.js';
import moves from '../data/moves.js';
import typeChart from '../data/types.js';

class Battle {
    constructor(playerTeam, opponent, input, onBattleEnd) {
        this.playerTeam = playerTeam;
        this.opponent = opponent;
        this.input = input;
        this.onBattleEnd = onBattleEnd;
        this.turn = 'player';
        this.log = []; // To store battle messages
        this.menu = {
            main: {
                options: ['Fight', 'Bag', 'Team', 'Run'],
                selected: 0,
            },
            fight: {
                options: [], // Will be populated with moves
                selected: 0,
            },
            current: 'main',
        };

        // Populate fight menu options
        const playerCreature = this.playerTeam[0];
        this.menu.fight.options = playerCreature.moves.map(moveId => moves[moveId].name);
    }

    start() {
        this.log.push(`A wild ${this.opponent.name} appeared!`);
    }

    update() {
        const menu = this.menu[this.menu.current];
        if (!menu) return;

        if (this.input.isKeyPressed('ArrowDown')) {
            menu.selected = (menu.selected + 1) % menu.options.length;
        } else if (this.input.isKeyPressed('ArrowUp')) {
            menu.selected = (menu.selected - 1 + menu.options.length) % menu.options.length;
        } else if (this.input.isKeyPressed('e') || this.input.isKeyPressed(' ')) {
            this.handleMenuSelection();
        }
    }

    handleMenuSelection() {
        const menu = this.menu[this.menu.current];
        const selection = menu.options[menu.selected];

        if (this.menu.current === 'main') {
            switch (selection) {
                case 'Fight':
                    this.menu.current = 'fight';
                    this.menu.fight.selected = 0;
                    break;
                case 'Bag':
                    this.log.push('Bag is not implemented yet.');
                    break;
                case 'Team':
                    this.log.push('Team is not implemented yet.');
                    break;
                case 'Run':
                    this.log.push('Got away safely!');
                    // For now, just end the battle. This should be improved later.
                    // A proper implementation would have a chance to fail.
                    // To properly end the battle, we should probably set gameState in Game.js
                    // For now, we can't do that from here. We'll just log a message.
                    break;
            }
        } else if (this.menu.current === 'fight') {
            this.handlePlayerMove(selection);
        }
    }

    handlePlayerMove(moveName) {
        const playerCreature = this.playerTeam[0];
        const opponentCreature = this.opponent;
        const move = Object.values(moves).find(m => m.name === moveName);

        // Player attacks
        const damage = this.calculateDamage(move, playerCreature, opponentCreature);
        opponentCreature.hp = Math.max(0, opponentCreature.hp - damage);
        this.log.push(`${playerCreature.name} used ${move.name}!`);
        this.log.push(`It did ${damage} damage.`);

        if (opponentCreature.hp <= 0) {
            this.log.push(`${opponentCreature.name} fainted!`);
            this.log.push('You won!');
            setTimeout(() => this.onBattleEnd(true), 2000); // End after 2s
            return;
        }

        // Opponent's turn
        setTimeout(() => this.handleOpponentTurn(), 1000); // Delay opponent's turn
    }

    handleOpponentTurn() {
        const playerCreature = this.playerTeam[0];
        const opponentCreature = this.opponent;

        // Simple AI: choose a random move
        const randomMoveId = opponentCreature.moves[Math.floor(Math.random() * opponentCreature.moves.length)];
        const move = moves[randomMoveId];

        const damage = this.calculateDamage(move, opponentCreature, playerCreature);
        playerCreature.hp = Math.max(0, playerCreature.hp - damage);
        this.log.push(`${opponentCreature.name} used ${move.name}!`);
        this.log.push(`It did ${damage} damage.`);

        if (playerCreature.hp <= 0) {
            this.log.push(`${playerCreature.name} fainted!`);
            this.log.push('You lost!');
            setTimeout(() => this.onBattleEnd(false), 2000); // End after 2s
            return;
        }

        this.menu.current = 'main';
    }

    calculateDamage(move, attacker, defender) {
        const power = move.power || 0;
        const attack = attacker.stats.attack;
        const defense = defender.stats.defense;

        const moveType = move.type;
        const defenderType = defender.type;
        const effectiveness = typeChart[moveType]?.[defenderType] ?? 1;

        const damage = Math.floor((power * attack / defense) / 5 * effectiveness) + 1;

        if (effectiveness > 1) {
            this.log.push("It's super effective!");
        } else if (effectiveness < 1) {
            this.log.push("It's not very effective...");
        }

        return damage;
    }

    draw(ctx) {
        // Background
        ctx.fillStyle = '#f8f8f8';
        ctx.fillRect(0, 0, 160, 144);

        // Opponent info
        this.drawInfoBox(ctx, 10, 10, this.opponent);

        // Player info
        this.drawInfoBox(ctx, 80, 80, this.playerTeam[0]);

        // Dialog box
        this.drawDialogBox(ctx);

        // Menu
        this.drawMenu(ctx);
    }

    drawInfoBox(ctx, x, y, creature) {
        ctx.fillStyle = 'white';
        ctx.fillRect(x, y, 70, 30);
        ctx.strokeStyle = 'black';
        ctx.strokeRect(x, y, 70, 30);

        ctx.fillStyle = 'black';
        ctx.font = '8px monospace';
        ctx.fillText(creature.name, x + 5, y + 10);
        ctx.fillText(`HP: ${creature.hp}/${creature.stats.hp}`, x + 5, y + 22);
    }

    drawDialogBox(ctx) {
        const dialogHeight = 40;
        const dialogY = 144 - dialogHeight;
        ctx.fillStyle = 'white';
        ctx.fillRect(0, dialogY, 160, dialogHeight);
        ctx.strokeStyle = 'black';
        ctx.strokeRect(0, dialogY, 160, dialogHeight);

        ctx.fillStyle = 'black';
        ctx.font = '8px monospace';
        if (this.log.length > 0) {
            ctx.fillText(this.log[this.log.length - 1], 10, dialogY + 15);
        }
    }

    drawMenu(ctx) {
        const menu = this.menu[this.menu.current];
        if (!menu) return;

        const menuX = 80;
        const menuY = 144 - 40;
        ctx.fillStyle = 'white';
        ctx.fillRect(menuX, menuY, 80, 40);
        ctx.strokeStyle = 'black';
        ctx.strokeRect(menuX, menuY, 80, 40);

        ctx.fillStyle = 'black';
        for (let i = 0; i < menu.options.length; i++) {
            const option = menu.options[i];
            if (i === menu.selected) {
                ctx.fillText(`> ${option}`, menuX + 5, menuY + 10 + i * 10);
            } else {
                ctx.fillText(option, menuX + 10, menuY + 10 + i * 10);
            }
        }
    }
}

export default Battle;
