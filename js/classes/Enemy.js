import Entity from './Entity.js';

export default class Enemy extends Entity {
    constructor(gameWidth, gameHeight, type) {
        super(0, 0, 15, 15, '#ffffff');
        this.gameWidth = gameWidth;
        this.gameHeight = gameHeight;
        this.type = type;
        this.speedX = 0;
        this.speedY = 0;
        this.spawn();
    }

    spawn() {
        const side = Math.floor(Math.random() * 4);
        switch(side) {
            case 0: this.x = Math.random() * this.gameWidth; this.y = -20; break;
            case 1: this.x = this.gameWidth + 20; this.y = Math.random() * this.gameHeight; break;
            case 2: this.x = Math.random() * this.gameWidth; this.y = this.gameHeight + 20; break;
            case 3: this.x = -20; this.y = Math.random() * this.gameHeight; break;
        }
        const angleToCenter = Math.atan2((this.gameHeight/2) - this.y, (this.gameWidth/2) - this.x);
        const speedMultiplier = (Math.random() * 100) + 150;
        this.speedX = Math.cos(angleToCenter) * speedMultiplier;
        this.speedY = Math.sin(angleToCenter) * speedMultiplier;
        let palette = [];
        if (this.type <= 2) {
            palette = ['#00f'];
        } else if (this.type <= 4) {
            palette = ['#00f', '#f00'];
        } else if (this.type === 5) {
            palette = ['#00f', '#f00', '#a0f'];
        } else {
            palette = ['#a0f'];
        }
        this.color = palette[Math.floor(Math.random() * palette.length)];
        if (this.color === '#a0f') {
            this.speedX *= 1.8;
            this.speedY *= 1.8;
            this.width = 12;
            this.height = 12;
            if (this.type >= 6) {
                this.speedX *= 1.3;
                this.speedY *= 1.3;
            }
        }
        if (this.type === 2) {
            this.rotationSpeed = 5;
            this.width = 25;
            this.height = 5;
        } else if (this.type === 3) {
            this.speedX *= 1.5;
            this.speedY *= 1.5;
            this.rotationSpeed = 2;
        }
    }

    update(deltaTime) {
        super.update(deltaTime);
        this.x += this.speedX * deltaTime;
        this.y += this.speedY * deltaTime;
        if (this.x < -100 || this.x > this.gameWidth + 100 ||
            this.y < -100 || this.y > this.gameHeight + 100) {
            this.markedForDeletion = true;
        }
    }
}