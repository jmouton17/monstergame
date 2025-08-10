const TILE_SIZE = 16;

class Player {
    constructor(x, y, input, map, onEnterGrass, onWarp, debug = false) {
        this.x = x;
        this.y = y;
        this.input = input;
        this.map = map;
        this.onEnterGrass = onEnterGrass;
        this.onWarp = onWarp;
        this.debug = debug;
        this.moveTimer = 0;
        this.moveCooldown = 200; // ms
    }

    update(deltaTime) {
        this.moveTimer += deltaTime;
        if (this.moveTimer < this.moveCooldown) {
            return;
        }

        let moved = false;
        let nextX = this.x;
        let nextY = this.y;

        if (this.input.isKeyDown('w') || this.input.isKeyDown('ArrowUp')) {
            nextY--;
            moved = true;
        } else if (this.input.isKeyDown('s') || this.input.isKeyDown('ArrowDown')) {
            nextY++;
            moved = true;
        } else if (this.input.isKeyDown('a') || this.input.isKeyDown('ArrowLeft')) {
            nextX--;
            moved = true;
        } else if (this.input.isKeyDown('d') || this.input.isKeyDown('ArrowRight')) {
            nextX++;
            moved = true;
        }

        if (moved && (this.debug || !this.map.isSolid(nextX, nextY))) {
            this.x = nextX;
            this.y = nextY;
            this.moveTimer = 0;
            if (this.map.isGrass(this.x, this.y)) {
                this.onEnterGrass();
            }
            if (this.map.isWarp(this.x, this.y)) {
                this.onWarp();
            }
        } else if (moved) {
            // If movement was attempted but failed, still reset the timer
            this.moveTimer = 0;
        }
    }

    draw(ctx) {
        ctx.fillStyle = '#f8f8f8'; // Player color
        ctx.fillRect(this.x * TILE_SIZE, this.y * TILE_SIZE, TILE_SIZE, TILE_SIZE);
    }
}

export default Player;
