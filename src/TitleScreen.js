import SaveGame from './SaveGame.js';

class TitleScreen {
    constructor(input) {
        this.input = input;
        this.hasSaveData = SaveGame.hasSaveData();
        this.options = ['New Game'];
        if (this.hasSaveData) {
            this.options.push('Continue');
        }
        this.selected = 0;
    }

    update() {
        if (this.input.isKeyPressed('ArrowDown')) {
            this.selected = (this.selected + 1) % this.options.length;
        } else if (this.input.isKeyPressed('ArrowUp')) {
            this.selected = (this.selected - 1 + this.options.length) % this.options.length;
        }
    }

    draw(ctx) {
        // Background
        ctx.fillStyle = '#0f380f';
        ctx.fillRect(0, 0, 160, 144);

        // Title
        ctx.fillStyle = 'white';
        ctx.font = '16px monospace';
        ctx.fillText('Creature RPG', 30, 50);

        // Menu
        ctx.font = '8px monospace';
        for (let i = 0; i < this.options.length; i++) {
            const option = this.options[i];

            ctx.fillStyle = 'white';
            if (option === 'Continue' && !this.hasSaveData) {
                ctx.fillStyle = '#888'; // Gray out if no save data
            }

            if (i === this.selected) {
                ctx.fillText(`> ${option}`, 50, 90 + i * 15);
            } else {
                ctx.fillText(option, 55, 90 + i * 15);
            }
        }
    }
}

export default TitleScreen;
