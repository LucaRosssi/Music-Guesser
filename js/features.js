const startButton = document.getElementById("startButton");
const restartButton = document.getElementById("restartButton");
const gameMenu = document.getElementById("gameMenu");

startButton.addEventListener("click", () => {
    startButton.style.display = "none";
    gameMenu.hidden = false;
});

restartButton.addEventListener("click", () => {
    gameMenu.hidden = true;
    startButton.style.display = "block";
});