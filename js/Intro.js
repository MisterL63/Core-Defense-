export default class Intro {
    constructor(width, height, onFinish) {
        this.width = width;
        this.height = height;
        this.onFinish = onFinish;
        this.lines = [
            "Salut. Je suis Gojo.",
            "Bienvenue dans Core Defense.",
            "Reste sur tes gardes — des ennemis arrivent.",
            "Appuie sur ENTRÉE pour commencer."
        ];
        this.currentLine = 0;
        this.portraitSources = ['image/GOJO1.png','image/GOJO2.png','image/GOJO3.png','image/GOJO4.png'];
        this.portraits = this.portraitSources.map(src => {
            const img = new Image();
            img.src = src;
            return img;
        });
        this.currentPortraitIndex = 0;
        this.portrait = this.portraits[this.currentPortraitIndex];
        this.portraitLoaded = this.portrait.complete;
        this.portraits.forEach(img => {
            img.onload = () => {
                if (img === this.portrait) this.portraitLoaded = true;
            };
        });
        this.enterDown = false;
    }

    update(keys, deltaTime) {
        if (keys.includes('Enter')) {
            if (!this.enterDown) {
                this.enterDown = true;
                this.currentLine++;
                this.currentPortraitIndex = (this.currentPortraitIndex + 1) % this.portraits.length;
                this.portrait = this.portraits[this.currentPortraitIndex];
                this.portraitLoaded = this.portrait.complete;
                if (!this.portraitLoaded) {
                    this.portrait.onload = () => { this.portraitLoaded = true; };
                }
                if (this.currentLine >= this.lines.length) {
                    if (this.onFinish) this.onFinish();
                }
            }
        } else {
            this.enterDown = false;
        }
    }

    draw(ctx) {
        ctx.fillStyle = 'rgba(0,0,0,0.8)';
        ctx.fillRect(0, 0, this.width, this.height);

        const boxMargin = 40;
        const boxHeight = 140;
        const boxY = this.height - boxHeight - boxMargin;
        ctx.fillStyle = '#111';
        ctx.strokeStyle = 'white';
        ctx.lineWidth = 3;
        ctx.fillRect(boxMargin, boxY, this.width - boxMargin * 2, boxHeight);
        ctx.strokeRect(boxMargin, boxY, this.width - boxMargin * 2, boxHeight);

        const portraitSize = boxHeight - 20;
        const portraitX = this.width - boxMargin - portraitSize - 10;
        const portraitY = boxY + 10;
        ctx.fillStyle = '#222';
        ctx.fillRect(portraitX - 4, portraitY - 4, portraitSize + 8, portraitSize + 8);
        if (this.portraitLoaded) {
            ctx.drawImage(this.portrait, portraitX, portraitY, portraitSize, portraitSize);
        } else {
            ctx.fillStyle = '#666';
            ctx.fillRect(portraitX, portraitY, portraitSize, portraitSize);
        }

        ctx.fillStyle = 'white';
        ctx.font = '20px Courier New';
        ctx.textAlign = 'left';
        const textX = boxMargin + 20;
        const textY = boxY + 40;
        const maxTextWidth = portraitX - textX - 10;

        ctx.fillText(this.lines[Math.min(this.currentLine, this.lines.length - 1)], textX, textY, maxTextWidth);
        if (this.currentLine + 1 < this.lines.length) {
            ctx.fillStyle = '#bbb';
            ctx.font = '16px Courier New';
            ctx.fillText(this.lines[this.currentLine + 1], textX, textY + 28, maxTextWidth);
        }

        ctx.textAlign = 'right';
        ctx.fillStyle = '#ccc';
        ctx.font = '14px Courier New';
        ctx.fillText('Appuyez sur ENTRÉE', this.width - boxMargin - 10 - portraitSize - 10, boxY + boxHeight - 12);
    }
}
