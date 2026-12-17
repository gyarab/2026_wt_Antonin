const SIZE = 10;
const WORD_COUNT = 8;
const WORD_BANK = 'JABLKO KNIHA SLUNCE MOST LES VLAK KOCKA HVEZDA SKOLA DUM STROM REKA HORA MESTO AUTO KLIC OKNO DVERE ZVIRE MOTYL PTACEK RYBA KUN LEV MEDVED ZEBRA TIGR BANAN HRUSKA POMERANC CITRON MRKEV CHLEB MLIKO VODA CAJ KAVA CUKROVI MICEK KOSTKA LETADLO LODKA VESMIR PLANETA ZAHRADA KYTARA'.split(' ');

const board = document.querySelector('#board');
const wordList = document.querySelector('#words');
const message = document.querySelector('#message');
const progress = document.querySelector('#progress');
const timerDisplay = document.querySelector('#timer');
const success = document.querySelector('#success');

let words = [];
let grid = [];
let placements = {};
let foundWords = [];
let selectedCells = [];
let startCell = null;
let seconds = 0;
let timer = null;

function randomNumber(max) {
  return Math.floor(Math.random() * max);
}

function makeGame() {
  words = WORD_BANK.slice().sort(() => Math.random() - 0.5).slice(0, WORD_COUNT);
  grid = Array.from({ length: SIZE }, () => Array(SIZE).fill(''));
  placements = {};
  foundWords = [];

  words.forEach((word, row) => {
    const startColumn = randomNumber(SIZE - word.length + 1);
    placements[word] = [];

    for (let i = 0; i < word.length; i++) {
      const column = startColumn + i;
      grid[row][column] = word[i];
      placements[word].push(row * SIZE + column);
    }
  });

  grid = grid.map(row => row.map(letter => letter || String.fromCharCode(65 + randomNumber(26))));
  seconds = 0;
  clearInterval(timer);
  timer = setInterval(() => {
    seconds++;
    updateTimer();
  }, 1000);
  success.classList.remove('show');
  message.textContent = 'Najdi slova!';
  showGame();
}

function showGame() {
  board.innerHTML = '';
  wordList.innerHTML = '';

  grid.forEach((row, rowNumber) => {
    row.forEach((letter, columnNumber) => {
      const cell = document.createElement('button');
      cell.type = 'button';
      cell.className = 'cell';
      cell.textContent = letter;
      cell.dataset.row = rowNumber;
      cell.dataset.column = columnNumber;
      board.appendChild(cell);
    });
  });

  words.forEach(word => {
    const item = document.createElement('span');
    item.className = 'word';
    item.textContent = word;
    item.id = `word-${word}`;
    wordList.appendChild(item);
  });

  updateProgress();
  updateTimer();
}

function selectCells(endCell) {
  if (!startCell) return;
  const startRow = Number(startCell.dataset.row);
  if (!endCell || !endCell.classList.contains('cell') || Number(endCell.dataset.row) !== startRow) {
    document.querySelectorAll('.selected').forEach(cell => cell.classList.remove('selected'));
    selectedCells = [];
    return;
  }

  document.querySelectorAll('.selected').forEach(cell => cell.classList.remove('selected'));
  selectedCells = [];

  const startColumn = Number(startCell.dataset.column);
  const endColumn = Number(endCell.dataset.column);
  const direction = startColumn <= endColumn ? 1 : -1;

  for (let column = startColumn; ; column += direction) {
    const cell = board.children[startRow * SIZE + column];
    cell.classList.add('selected');
    selectedCells.push(cell);
    if (column === endColumn) break;
  }
}

board.addEventListener('pointerdown', event => {
  const cell = event.target.closest('.cell');
  if (!cell) return;

  event.preventDefault();
  startCell = cell;
  selectCells(cell);
});

document.addEventListener('pointermove', event => {
  if (startCell) {
    const cell = document.elementFromPoint(event.clientX, event.clientY);
    selectCells(cell && cell.closest('.cell'));
  }
});

document.addEventListener('pointerup', () => {
  if (!startCell) return;

  const selectedWord = selectedCells.map(cell => cell.textContent).join('');
  const backwardsWord = selectedWord.split('').reverse().join('');
  const word = words.find(item =>
    !foundWords.includes(item) && (item === selectedWord || item === backwardsWord)
  );

  if (word) {
    foundWords.push(word);
    document.querySelector(`#word-${word}`).classList.add('done');
    placements[word].forEach(index => board.children[index].classList.add('found'));
    message.textContent = `Našel(a) jsi ${word}!`;
  } else {
    message.textContent = 'Zkus to znovu.';
  }

  selectedCells.forEach(cell => cell.classList.remove('selected'));
  selectedCells = [];
  startCell = null;
  updateProgress();

  if (foundWords.length === words.length) {
    clearInterval(timer);
    success.classList.add('show');
    message.textContent = 'Hotovo!';
  }
});

function updateProgress() {
  progress.textContent = `${foundWords.length} / ${words.length}`;
}

function updateTimer() {
  const minutes = String(Math.floor(seconds / 60)).padStart(2, '0');
  const remainingSeconds = String(seconds % 60).padStart(2, '0');
  timerDisplay.textContent = `${minutes}:${remainingSeconds}`;
}

document.querySelector('#newGame').addEventListener('click', makeGame);
makeGame();
