class TeamScreen {
    constructor(team) {
        this.team = team;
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
        ctx.fillText('Your Team', 10, 20);

        // Creature list
        for (let i = 0; i < this.team.length; i++) {
            const creature = this.team[i];
            ctx.fillText(creature.name, 20, 40 + i * 20);
            ctx.fillText(`HP: ${creature.hp}/${creature.stats.hp}`, 80, 40 + i * 20);
        }
    }
}

export default TeamScreen;
