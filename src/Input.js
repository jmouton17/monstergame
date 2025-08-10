class Input {
    constructor() {
        this.keys = {};
        this.justPressed = {};
        this.prevKeys = {};

        window.addEventListener('keydown', e => this.keys[e.key.toLowerCase()] = true);
        window.addEventListener('keyup', e => this.keys[e.key.toLowerCase()] = false);
    }

    update() {
        this.justPressed = {};
        for (const key in this.keys) {
            if (this.keys[key] && !this.prevKeys[key]) {
                this.justPressed[key] = true;
            }
        }
        this.prevKeys = { ...this.keys };
    }

    isKeyDown(key) {
        return this.keys[key.toLowerCase()] || false;
    }

    isKeyPressed(key) {
        return this.justPressed[key.toLowerCase()] || false;
    }
}

export default Input;
