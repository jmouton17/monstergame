class Dialog {
    constructor() {
        this.message = null;
        this.isActive = false;
    }

    show(message) {
        this.message = message;
        this.isActive = true;
    }

    hide() {
        this.isActive = false;
        this.message = null;
    }

    draw(ctx, canvas) {
        if (!this.isActive) {
            return;
        }

        const dialogHeight = 50;
        const dialogY = canvas.height - dialogHeight;

        // Draw dialog box
        ctx.fillStyle = 'white';
        ctx.fillRect(0, dialogY, canvas.width, dialogHeight);
        ctx.strokeStyle = 'black';
        ctx.strokeRect(0, dialogY, canvas.width, dialogHeight);

        // Draw text
        ctx.fillStyle = 'black';
        ctx.font = '12px monospace';
        ctx.fillText(this.message, 10, dialogY + 20);
    }
}

export default Dialog;
