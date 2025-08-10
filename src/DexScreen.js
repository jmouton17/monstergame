import creatures from '../data/creatures.js';

class DexScreen {
    constructor() {
        this.allCreatures = Object.values(creatures);
        this.isActive = false;
    }

    draw(ctx) {
        if (!this.isActive) return;

        // Background
        ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
        ctx.fillRect(0, 0, 160, 144);

        // Title
        ctx.fillStyle = 'white';
        ctx.font = '12px monospace';
        ctx.fillText('Creature Dex', 10, 20);

        // Creature list
        for (let i = 0; i < this.allCreatures.length; i++) {
            const creature = this.allCreatures[i];
            ctx.fillText(`${i+1}. ${creature.name}`, 20, 40 + i * 15);
        }
    }
}

export default DexScreen;
