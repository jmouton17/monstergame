import TeamScreen from './TeamScreen.js';
import DexScreen from './DexScreen.js';

class Menu {
    constructor(game, input, playerTeam) {
        this.game = game;
        this.input = input;
        this.playerTeam = playerTeam;
        this.options = ['Dex', 'Team', 'Save', 'Settings', 'Quit'];
        this.selected = 0;
        this.isActive = false;
        this.submenu = null; // can be 'team', 'dex', etc.

        this.teamScreen = new TeamScreen(this.playerTeam);
        this.dexScreen = new DexScreen();
    }

    update() {
        if (!this.isActive) return;

        if (this.submenu) {
            if (this.input.isKeyPressed('escape')) {
                this.submenu = null;
                this.teamScreen.isActive = false;
                this.dexScreen.isActive = false;
            }
            return;
        }

        if (this.input.isKeyPressed('ArrowDown')) {
            this.selected = (this.selected + 1) % this.options.length;
        } else if (this.input.isKeyPressed('ArrowUp')) {
            this.selected = (this.selected - 1 + this.options.length) % this.options.length;
        } else if (this.input.isKeyPressed('e') || this.input.isKeyPressed(' ')) {
            this.handleSelection();
        }
    }

    handleSelection() {
        const selection = this.options[this.selected];
        switch (selection) {
            case 'Dex':
                this.submenu = 'dex';
                this.dexScreen.isActive = true;
                break;
            case 'Team':
                this.submenu = 'team';
                this.teamScreen.isActive = true;
                break;
            case 'Save':
                this.game.saveGame();
                break;
            // Other cases will be handled later
        }
    }

    draw(ctx) {
        if (!this.isActive) return;

        if (this.submenu === 'team') {
            this.teamScreen.draw(ctx);
            return;
        }
        if (this.submenu === 'dex') {
            this.dexScreen.draw(ctx);
            return;
        }

        const menuX = 100;
        const menuY = 10;
        const menuWidth = 50;
        const menuHeight = 70;

        // Draw menu box
        ctx.fillStyle = 'white';
        ctx.fillRect(menuX, menuY, menuWidth, menuHeight);
        ctx.strokeStyle = 'black';
        ctx.strokeRect(menuX, menuY, menuWidth, menuHeight);

        // Draw options
        ctx.fillStyle = 'black';
        ctx.font = '8px monospace';
        for (let i = 0; i < this.options.length; i++) {
            const option = this.options[i];
            if (i === this.selected) {
                ctx.fillText(`> ${option}`, menuX + 5, menuY + 10 + i * 10);
            } else {
                ctx.fillText(option, menuX + 10, menuY + 10 + i * 10);
            }
        }
    }
}

export default Menu;
