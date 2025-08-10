const TILE_SIZE = 16;

class NPC {
    constructor(x, y, message, id = null) {
        this.x = x;
        this.y = y;
        this.message = message;
        this.id = id;
    }

    draw(ctx) {
        ctx.fillStyle = '#ff0000'; // NPC color
        ctx.fillRect(this.x * TILE_SIZE, this.y * TILE_SIZE, TILE_SIZE, TILE_SIZE);
    }

    talk() {
        // This will be handled by a dialog system later
        console.log(this.message);
    }
}

export default NPC;
