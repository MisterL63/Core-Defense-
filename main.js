import Game from './js/Game.js';

window.addEventListener('load', function() {
    const canvas = document.getElementById('gameCanvas');
    canvas.width = 600;
    canvas.height = 600;

    const game = new Game(canvas);
    let lastTime = 0;

    function animate(timeStamp) {
        const deltaTime = (timeStamp - lastTime) / 1000;
        lastTime = timeStamp;
        game.render(deltaTime);
        requestAnimationFrame(animate);
    }
    animate(0);
});