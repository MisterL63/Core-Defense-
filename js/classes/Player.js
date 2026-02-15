import Entity from './Entity.js';

export default class Player extends Entity {
    constructor(gameWidth, gameHeight) {
        super(gameWidth / 2, gameHeight / 2, 20, 20, '#ff3333');
        this.speed = 300;
        this.gameWidth = gameWidth;
        this.gameHeight = gameHeight;
        this.arenaPadding = 50;
        this.invincibleTimer = 0;
    }

    update(input, deltaTime) {
        if (input.includes('ArrowUp')) this.y -= this.speed * deltaTime;
        if (input.includes('ArrowDown')) this.y += this.speed * deltaTime;
        if (input.includes('ArrowLeft')) this.x -= this.speed * deltaTime;
        if (input.includes('ArrowRight')) this.x += this.speed * deltaTime;
        if (this.invincibleTimer > 0) {
            this.invincibleTimer -= deltaTime;
            this.color = '#ffff00';
        } else {
            this.color = '#ff3333';
        }
        const margin = 3;
        const minX = this.arenaPadding + this.width / 2 + margin;
        const maxX = this.gameWidth - this.arenaPadding - this.width / 2 - margin;
        const minY = this.arenaPadding + this.height / 2 + margin;
        const maxY = this.gameHeight - this.arenaPadding - this.height / 2 - margin;

        if (this.x < minX) this.x = minX;
        if (this.x > maxX) this.x = maxX;
        if (this.y < minY) this.y = minY;
        if (this.y > maxY) this.y = maxY;
    }
}