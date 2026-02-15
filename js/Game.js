import Player from './classes/Player.js';
import Enemy from './classes/Enemy.js';
import Bonus from './classes/Bonus.js';
import InputHandler from './utils/InputHandler.js';
import Intro from './Intro.js';

export default class Game {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.width = canvas.width;
        this.height = canvas.height;
        this.STATES = { MENU: 0, PLAYING: 1, GAMEOVER: 2, WIN: 3, INTRO: 4 };
        this.currentState = this.STATES.INTRO;
        this.input = new InputHandler();
        this.player = new Player(this.width, this.height);
        this.intro = new Intro(this.width, this.height, () => this.resetGame());
        this.enemies = [];
        this.enemyTimer = 0;
        this.enemyInterval = 1000;
        // bonuses
        this.bonuses = [];
        this.bonusTimer = 0;
        this.bonusInterval = 3; // un spawn possible toutes les 3s
        this.score = 0;
        this.lives = 3;
        this.level = 1;
        this.maxLevel = 5;
        this.levelDuration = 0;
        this.infinite = false;
        this.highScore = localStorage.getItem('coreDefenseHighScore') || 0;
        this.isDying = false;
        this.deathDuration = 1; 
        this.deathElapsed = 0;
        this.deathPosX = 0;
        this.deathPosY = 0;
    }

    render(deltaTime) {
        this.ctx.clearRect(0, 0, this.width, this.height);
        switch (this.currentState) {
            case this.STATES.INTRO:
                this.intro.update(this.input.keys, deltaTime);
                this.intro.draw(this.ctx);
                break;
            case this.STATES.MENU:
                this.drawMenu();
                if (this.input.keys.includes('Enter')) this.resetGame();
                break;
            case this.STATES.PLAYING:
                this.updateGame(deltaTime);
                this.drawGame();
                break;
            case this.STATES.GAMEOVER:
                this.drawGameOver();
                if (this.input.keys.includes('Enter')) this.currentState = this.STATES.MENU;
                break;
            case this.STATES.WIN:
                this.drawWin();
                if (this.input.keys.includes('Enter')) this.currentState = this.STATES.MENU;
                break;
        }
    }

    resetGame() {
        this.player = new Player(this.width, this.height);
        this.enemies = [];
        this.score = 0;
        this.lives = 3;
        this.level = 1;
        this.levelDuration = 0;
        this.infinite = false;
        this.enemyInterval = 1000;
        // reset bonus state
        this.bonuses = [];
        this.bonusTimer = 0;
        this.currentState = this.STATES.PLAYING;
    }

    updateGame(deltaTime) {
        this.player.update(this.input.keys, deltaTime);
        this.levelDuration += deltaTime;
        if (this.levelDuration > 10) {
            if (this.level < this.maxLevel) {
                this.level++;
                this.levelDuration = 0;
                this.enemyInterval = Math.max(100, this.enemyInterval - 200);
            } else {
                this.infinite = true;
                this.levelDuration = 0;
                this.enemyInterval = Math.max(50, this.enemyInterval - 50);
            }
        }
        if (this.enemyTimer > this.enemyInterval) {
            const spawnType = this.infinite ? this.maxLevel + 1 : this.level;
            this.enemies.push(new Enemy(this.width, this.height, spawnType));
            this.enemyTimer = 0;
        } else {
            this.enemyTimer += deltaTime * 1000;
        }
        // bonus spawn
        if (this.bonusTimer > this.bonusInterval) {
            if (Math.random() < 0.4) { // chance augmentée à 40%
                const r = Math.random();
                let type;
                if (r < 0.6) type = 0;
                else if (r < 0.85) type = 1;
                else type = 2;
                this.bonuses.push(new Bonus(this.width, this.height, type));
            }
            this.bonusTimer = 0;
        } else {
            this.bonusTimer += deltaTime;
        }
        this.enemies.forEach(enemy => {
            if (!this.isDying) {
                enemy.update(deltaTime);
                if (this.checkCollision(this.player, enemy)) {
                    enemy.markedForDeletion = true;
                    if (this.player.invincibleTimer <= 0) {
                        this.lives--;
                    }
                    if (this.lives <= 0 && !this.isDying) {
                        // trigger death animation
                        this.isDying = true;
                        this.deathElapsed = 0;
                        this.deathPosX = this.player.x;
                        this.deathPosY = this.player.y;
                    }
                }
            }
        });
        this.bonuses.forEach(bonus => {
            bonus.update(deltaTime);
            if (this.checkCollision(this.player, bonus)) {
                bonus.markedForDeletion = true;
                switch (bonus.type) {
                    case 0:
                        this.lives++;
                        break;
                    case 1:
                        this.player.invincibleTimer = 2;
                        break;
                    case 2:
                        this.enemies.forEach(e => e.markedForDeletion = true);
                        break;
                }
            }
        });
        // remove dead enemies/bonuses even during dying
        this.enemies = this.enemies.filter(e => !e.markedForDeletion);
        this.bonuses = this.bonuses.filter(b => !b.markedForDeletion);
        // advance death timer if playing died
        if (this.isDying) {
            this.deathElapsed += deltaTime;
            if (this.deathElapsed >= this.deathDuration) {
                this.isDying = false;
                this.currentState = this.STATES.GAMEOVER;
            }
        }
        this.score++;
    }

    checkCollision(rect1, rect2) {
        return (
            rect1.x - rect1.width/2 < rect2.x + rect2.width/2 &&
            rect1.x + rect1.width/2 > rect2.x - rect2.width/2 &&
            rect1.y - rect1.height/2 < rect2.y + rect2.height/2 &&
            rect1.y + rect1.height/2 > rect2.y - rect2.height/2
        );
    }

    drawGame() {
        this.ctx.strokeStyle = 'white';
        this.ctx.lineWidth = 4;
        this.ctx.strokeRect(50, 50, this.width - 100, this.height - 100);
        if (this.isDying) {
            this.drawDeath();
        } else {
            this.player.draw(this.ctx);
        }
        this.enemies.forEach(e => e.draw(this.ctx));
        this.bonuses.forEach(b => b.draw(this.ctx));
        this.drawUI();
    }

    drawUI() {
        this.ctx.fillStyle = 'white';
        this.ctx.font = '20px Courier New';
        this.ctx.textAlign = 'left';
        this.ctx.fillText(`Score: ${this.score}`, 10, 30);
        const levelText = this.level + (this.infinite ? '+' : '');
        this.ctx.fillText(`Level: ${levelText}`, 10, this.height - 10);
        this.ctx.textAlign = 'right';
        this.ctx.fillText(`Vies: ${this.lives}`, this.width - 10, 30);
        if (this.player.invincibleTimer > 0) {
            this.ctx.fillText(`Invincible: ${this.player.invincibleTimer.toFixed(1)}`, this.width - 10, 55);
        }
        this.ctx.fillText(`High Score: ${this.highScore}`, this.width - 10, this.height - 10);
    }

    drawDeath() {
        const t = Math.min(1, this.deathElapsed / this.deathDuration);
        const offsetX = t * 30;
        const offsetY = t * 200;
        const full = this.player.width;
        const half = full / 2;
        this.ctx.fillStyle = this.player.color;
        this.ctx.fillRect(this.deathPosX - offsetX - half, this.deathPosY + offsetY - half, half, full);
        this.ctx.fillRect(this.deathPosX + offsetX, this.deathPosY + offsetY - half, half, full);
    }

    drawMenu() {
        this.ctx.fillStyle = 'white';
        this.ctx.textAlign = 'center';
        this.ctx.font = '40px Courier New';
        this.ctx.fillText("CORE DEFENSE", this.width/2, this.height/2 - 40);
        this.ctx.font = '20px Courier New';
        this.ctx.fillText("Appuyez sur ENTRÉE pour commencer", this.width/2, this.height/2 + 20);
        this.ctx.fillText(`Meilleur Score: ${this.highScore}`, this.width/2, this.height/2 + 60);
    }

    drawGameOver() {
        this.ctx.fillStyle = 'red';
        this.ctx.textAlign = 'center';
        this.ctx.font = '40px Courier New';
        this.ctx.fillText("GAME OVER", this.width/2, this.height/2 - 20);
        this.ctx.fillStyle = 'white';
        this.ctx.font = '20px Courier New';
        this.ctx.fillText(`Score Final: ${this.score}`, this.width/2, this.height/2 + 20);
        this.ctx.fillText("Appuyez sur ENTRÉE pour Recommencer", this.width/2, this.height/2 + 60);
    }
    
    drawWin() {
        this.ctx.fillStyle = '#00ff00';
        this.ctx.textAlign = 'center';
        this.ctx.font = '40px Courier New';
        this.ctx.fillText("VICTOIRE !", this.width/2, this.height/2 - 20);
        this.ctx.fillStyle = 'white';
        this.ctx.font = '20px Courier New';
        this.ctx.fillText(`Score Final: ${this.score}`, this.width/2, this.height/2 + 20);
        this.ctx.fillText("Appuyez sur ENTRÉE pour Menu", this.width/2, this.height/2 + 60);
    }
}