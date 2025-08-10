const TILE_SIZE = 16;

class Camera {
    constructor(canvas, followObject) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.followObject = followObject;
        this.x = 0;
        this.y = 0;
    }

    update() {
        this.x = this.followObject.x * TILE_SIZE - this.canvas.width / 2 + TILE_SIZE / 2;
        this.y = this.followObject.y * TILE_SIZE - this.canvas.height / 2 + TILE_SIZE / 2;
    }

    apply() {
        this.ctx.save();
        this.ctx.translate(-this.x, -this.y);
    }

    release() {
        this.ctx.restore();
    }
}

export default Camera;
