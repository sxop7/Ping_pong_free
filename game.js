// Pong game variables
const canvas = document.getElementById('pong');
const ctx = canvas.getContext('2d');

const paddleWidth = 14;
const paddleHeight = 90;
const paddleMargin = 24;

const ballSize = 16;
const ballSpeed = 6;

let playerScore = 0;
let aiScore = 0;

// Paddle objects
const player = {
    x: paddleMargin,
    y: canvas.height / 2 - paddleHeight / 2,
    width: paddleWidth,
    height: paddleHeight,
    speed: 0
};

const ai = {
    x: canvas.width - paddleMargin - paddleWidth,
    y: canvas.height / 2 - paddleHeight / 2,
    width: paddleWidth,
    height: paddleHeight,
    speed: 4
};

// Ball object
const ball = {
    x: canvas.width / 2 - ballSize / 2,
    y: canvas.height / 2 - ballSize / 2,
    size: ballSize,
    speedX: ballSpeed * (Math.random() > 0.5 ? 1 : -1),
    speedY: ballSpeed * (Math.random() > 0.5 ? 1 : -1)
};

// Draw paddles and ball
function drawRect(x, y, w, h, color="#fff") {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
}

function drawBall(x, y, size) {
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.arc(x + size/2, y + size/2, size/2, 0, Math.PI * 2);
    ctx.fill();
}

// Draw everything
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw paddles
    drawRect(player.x, player.y, player.width, player.height, "#0ff");
    drawRect(ai.x, ai.y, ai.width, ai.height, "#f00");

    // Draw ball
    drawBall(ball.x, ball.y, ball.size);
}

// Update ball position and handle collisions
function updateBall() {
    ball.x += ball.speedX;
    ball.y += ball.speedY;

    // Wall collision (top/bottom)
    if (ball.y < 0) {
        ball.y = 0;
        ball.speedY *= -1;
    } else if (ball.y + ball.size > canvas.height) {
        ball.y = canvas.height - ball.size;
        ball.speedY *= -1;
    }

    // Paddle collision (left/player)
    if (ball.x < player.x + player.width &&
        ball.y + ball.size > player.y &&
        ball.y < player.y + player.height &&
        ball.x > player.x) {
        ball.x = player.x + player.width;
        ball.speedX *= -1.08;
        ball.speedY += player.speed * 0.4;
    }

    // Paddle collision (right/ai)
    if (ball.x + ball.size > ai.x &&
        ball.y + ball.size > ai.y &&
        ball.y < ai.y + ai.height &&
        ball.x + ball.size < ai.x + ai.width + ball.size) {
        ball.x = ai.x - ball.size;
        ball.speedX *= -1.08;
        ball.speedY += ai.speed * 0.4;
    }

    // Score
    if (ball.x < 0) {
        aiScore++;
        resetBall(-1);
    } else if (ball.x + ball.size > canvas.width) {
        playerScore++;
        resetBall(1);
    }

    document.getElementById("player-score").textContent = playerScore;
    document.getElementById("ai-score").textContent = aiScore;
}

// Basic AI paddle movement
function updateAI() {
    let center = ai.y + ai.height / 2;
    if (center < ball.y + ball.size / 2 - 10) {
        ai.y += ai.speed;
        ai.speed = Math.min(ai.speed + 0.3, 8);
    } else if (center > ball.y + ball.size / 2 + 10) {
        ai.y -= ai.speed;
        ai.speed = Math.min(ai.speed + 0.3, 8);
    } else {
        ai.speed = 4;
    }
    // Clamp position
    if (ai.y < 0) ai.y = 0;
    if (ai.y + ai.height > canvas.height) ai.y = canvas.height - ai.height;
}

// Reset ball to center after score
function resetBall(direction = 1) {
    ball.x = canvas.width / 2 - ballSize / 2;
    ball.y = canvas.height / 2 - ballSize / 2;
    ball.speedX = ballSpeed * direction * (Math.random() > 0.5 ? 1 : -1);
    ball.speedY = ballSpeed * (Math.random() > 0.5 ? 1 : -1);
}

// Player paddle follows mouse Y
canvas.addEventListener('mousemove', function(e) {
    // Get mouse position relative to canvas
    const rect = canvas.getBoundingClientRect();
    let mouseY = e.clientY - rect.top;
    player.y = mouseY - player.height / 2;
    // Clamp
    if (player.y < 0) player.y = 0;
    if (player.y + player.height > canvas.height) player.y = canvas.height - player.height;
    player.speed = mouseY - (player.y + player.height/2);
});

// Main game loop
function gameLoop() {
    updateBall();
    updateAI();
    draw();
    requestAnimationFrame(gameLoop);
}

// Start game
resetBall();
gameLoop();