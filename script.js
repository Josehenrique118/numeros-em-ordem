const grid = document.getElementById("grid");
const timer = document.getElementById("timer");
const restartBtn = document.getElementById("restart");

let numbers = [];
let current = 1;
let startTime;
let interval;

function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

function createGrid() {
  grid.innerHTML = "";
  numbers = shuffle([...Array(25).keys()].map(n => n + 1));
  current = 1;

  numbers.forEach(num => {
    const btn = document.createElement("button");
    btn.classList.add("cell");
    btn.textContent = num;
    btn.addEventListener("click", () => handleClick(btn, num));
    grid.appendChild(btn);
  });

  timer.textContent = "⏱️ Tempo: 0.0s";
  clearInterval(interval);
  startTime = Date.now();
  interval = setInterval(updateTimer, 100);
}

function handleClick(btn, num) {
  if (num === current) {
    btn.disabled = true;
    btn.style.background = "#9e9e9e";
    current++;

    if (current > 25) {
      clearInterval(interval);
      const timeTaken = ((Date.now() - startTime) / 1000).toFixed(1);
      timer.textContent = `🎉 Você venceu em ${timeTaken} segundos!`;
    }
  }
}

function updateTimer() {
  const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
  timer.textContent = `⏱️ Tempo: ${elapsed}s`;
}

restartBtn.addEventListener("click", createGrid);

// Inicializa o jogo ao carregar
createGrid();
