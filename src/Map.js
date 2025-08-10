const TILE_SIZE = 16;

class Map {
    constructor(mapData) {
        this.mapData = mapData;
        this.tiles = mapData.layers[0].data;
        this.width = mapData.width;
        this.height = mapData.height;
    }

    draw(ctx) {
        for (let y = 0; y < this.height; y++) {
            for (let x = 0; x < this.width; x++) {
                const tile = this.tiles[y * this.width + x];
                if (tile === 1) {
                    ctx.fillStyle = '#306230'; // Wall
                } else if (tile === 2) {
                    ctx.fillStyle = '#348822'; // Grass
                } else if (tile === 3) {
                    ctx.fillStyle = '#0000ff'; // Warp
                } else {
                    ctx.fillStyle = '#8bac0f'; // Floor
                }
                ctx.fillRect(x * TILE_SIZE, y * TILE_SIZE, TILE_SIZE, TILE_SIZE);
            }
        }
    }

    getTile(x, y) {
        if (x < 0 || x >= this.width || y < 0 || y >= this.height) {
            return -1; // Out of bounds
        }
        return this.tiles[y * this.width + x];
    }

    isSolid(x, y) {
        return this.getTile(x, y) === 1;
    }

    isGrass(x, y) {
        return this.getTile(x, y) === 2;
    }

    isWarp(x, y) {
        return this.getTile(x, y) === 3;
    }
}

export default Map;
