export default class Entity {
    constructor(x, y, width, height, color) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.color = color;
        
        this.angle = 0;
        this.rotationSpeed = 0;
        
        this.markedForDeletion = false;
    }

    update(deltaTime) {
        this.angle += this.rotationSpeed * deltaTime;
    }

    draw(ctx) {
        ctx.save();

        ctx.translate(this.x, this.y);
        
        ctx.rotate(this.angle);

        ctx.fillStyle = this.color;
        ctx.fillRect(-this.width / 2, -this.height / 2, this.width, this.height);

        ctx.restore();
    }
}