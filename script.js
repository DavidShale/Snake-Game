const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const boxSize = 20;

const rows = canvas.height / boxSize;
const cols = canvas.width / boxSize;

let snake = [{x: 5 * boxSize, y: 5 * boxSize}];

let direction = {x: 0, y: 0};

let food = randomFood();
let score = 0;
let gameRunning = true;
document.addEventListener("keydown", changeDirection);

function gamepro() {
  if (!gameRunning) return;

  setTimeout(() => {
    clearCanvas();
    drawFood();
    moveSnake();
    drawSnake();
    gamepro();
  }, 150);
}

function clearCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function drawSnake() {
  ctx.fillStyle = "green";
  snake.forEach((part) => ctx.fillRect(part.x, part.y, boxSize, boxSize));
}

function drawFood() {
  ctx.fillStyle = "red";
  ctx.fillRect(food.x, food.y, boxSize, boxSize);
}

function moveSnake() {
  if (!gameRunning) return;

  const head = {x: snake[0].x + direction.x, y: snake[0].y + direction.y};

  if (head.x < 0) head.x = canvas.width - boxSize;

  if (head.x >= canvas.width) head.x = 0;

  if (head.y < 0) head.y = canvas.height - boxSize;

  if (head.y >= canvas.height) head.y = 0;

  for (let i = 1; i < snake.length; i++) {
    if (head.x === snake[i].x && head.y === snake[i].y) {
      GameOver();
      return;
    }
  }

  if (head.x === food.x && head.y === food.y) {
    food = randomFood();
    score++;
    document.getElementById("score").textContent = score;
  } else {
    snake.pop();
  }

  snake.unshift(head);
}

function changeDirection(event) {
  const key = event.key;

  const {x, y} = direction;

  if (key === "ArrowUp" && y === 0) direction = {x: 0, y: -boxSize};
  if (key === "ArrowDown" && y === 0) direction = {x: 0, y: boxSize};
  if (key === "ArrowLeft" && x === 0) direction = {x: -boxSize, y: 0};
  if (key === "ArrowRight" && x === 0) direction = {x: boxSize, y: 0};
}

function randomFood() {
  const x = Math.floor(Math.random() * cols) * boxSize;
  const y = Math.floor(Math.random() * rows) * boxSize;

  return {x, y};
}

function GameOver() {
  gameRunning = false;
  document.getElementById("game-over").style.display = "block";
  document.getElementById("final-score").textContent = score;
}

function resetGame() {
  snake = [{x: 5 * boxSize, y: 5 * boxSize}];
  direction = {x: 0, y: 0};

  food = randomFood();
  score = 0;
  gameRunning = true;
  document.getElementById("score").textContent = score;
  document.getElementById("game-over").style.display = "none";
  gamepro();
}

document.getElementById("resetButton").addEventListener("click", resetGame);
gamepro();
