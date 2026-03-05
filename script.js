var _a, _b, _c;
let playerScore = 0;
let botScore = 0;
let correctAnswer = 0;
let currentAction = "";
const playerScoreEl = document.getElementById("playerScore");
const botScoreEl = document.getElementById("botScore");
const questionBox = document.getElementById("questionBox");
(_a = document.getElementById("passBtn")) === null || _a === void 0 ? void 0 : _a.addEventListener("click", () => attempt("pass"));
(_b = document.getElementById("shootBtn")) === null || _b === void 0 ? void 0 : _b.addEventListener("click", () => attempt("shoot"));
(_c = document.getElementById("dribbleBtn")) === null || _c === void 0 ? void 0 : _c.addEventListener("click", () => attempt("dribble"));
function randomMath() {
const num1 = Math.floor(Math.random() * 10) + 1;
const num2 = Math.floor(Math.random() * 10) + 1;
const operators = ["+", "-", "*"];
const operator = operators[Math.floor(Math.random() * 3)];
if (operator === "+")
correctAnswer = num1 + num2;
if (operator === "-")
correctAnswer = num1 - num2;
if (operator === "*")
correctAnswer = num1 * num2;
return `${num1} ${operator} ${num2}`;
}
function attempt(action) {
var _a;
currentAction = action;
const question = randomMath();
questionBox.innerHTML =
`Solve to ${action.toUpperCase()}!<br><br>
${question} =
<input id="answerInput" type="number">
<button id="submitBtn">Submit</button>`;
(_a = document.getElementById("submitBtn")) === null || _a === void 0 ? void 0 : _a.addEventListener("click", checkAnswer);
}
function checkAnswer() {
const input = document.getElementById("answerInput");
const userAnswer = Number(input.value);
if (userAnswer === correctAnswer) {
success();
}
else {
fail();
}
questionBox.innerHTML = "";
updateScore();
checkWinner();
}
function success() {
if (currentAction === "shoot") {
alert("GOAL!!! ⚽");
playerScore++;
}
else {
alert(`Successful ${currentAction}!`);
}
}
function fail() {
if (currentAction === "shoot") {
alert("Saved by the goalkeeper!");
}
else {
alert("Defender stole the ball!");
}
botTurn();
}
function botTurn() {
if (Math.random() > 0.6) {
alert("Bot scored!");
botScore++;
}
else {
alert("Bot missed!");
}
}
function updateScore() {
playerScoreEl.textContent = playerScore.toString();
botScoreEl.textContent = botScore.toString();
}
function checkWinner() {
if (playerScore === 3) {
alert("YOU WIN!");
resetGame();
}
if (botScore === 3) {
alert("Bot Wins!");
resetGame();
}
}
function resetGame() {
playerScore = 0;
botScore = 0;
updateScore();
}

