import Entity from './Entity.js';

// type: 0 = life, 1 = invincible, 2 = bomb
export default class Bonus extends Entity {
    constructor(gameWidth, gameHeight, type) {
        const size = 20;
        const padding = 50 + size/2 + 3;
        const x = padding + Math.random() * (gameWidth - padding*2);
        const y = padding + Math.random() * (gameHeight - padding*2);
        let color = '#0f0';
        if (type === 1) color = '#ff0';
        if (type === 2) color = '#a0f';
        super(x, y, size, size, color);
        this.type = type;
        this.gameWidth = gameWidth;
        this.gameHeight = gameHeight;
    }

    update(deltaTime) {

    }
}
