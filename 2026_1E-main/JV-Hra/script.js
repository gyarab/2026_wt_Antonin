const SIZE = 10, WORD_COUNT = 8, STORAGE_KEY = 'osmismerka-hra';
const BANK = 'JABLKO KNIHA SLUNCE MOST LES VLAK KOCKA HVEZDA SKOLA DUM STROM REKA HORA MESTO AUTO KLIC OKNO DVERE ZVIRE MOTYL PTACEK RYBA KUN LEV MEDVED ZEBRA TIGR BANAN HRUSKA POMERANC CITRON MRKEV CHLEB MLIKO VODA CAJ KAVA CUKROVI MICEK KOSTKA LETADLO LODKA VESMIR PLANETA ZAHRADA KYTARA'.split(' ');
const DIRECTIONS = [[0, 1], [1, 0], [1, 1], [1, -1], [-1, 0], [0, -1], [-1, -1], [-1, 1]];
const $ = selector => document.querySelector(selector), board = $('#board');
let words = [], grid = [], placements = {}, found = new Set(), start = null, selected = [], dragging = false, startedAt = null, elapsed = 0, timerId = null, won = false;
const random = max => Math.floor(Math.random() * max), key = (r, c) => `${r},${c}`;
const time = seconds => `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;

function canPlace(word, r, c, dr, dc) {
  for (let i = 0; i < word.length; i++) {
    const y = r + i * dr, x = c + i * dc;
    if (y < 0 || y >= SIZE || x < 0 || x >= SIZE || (grid[y][x] && grid[y][x] !== word[i])) return false;
  }
  return true;
}

function createGrid() {
  for (let generation = 0; generation < 200; generation++) {
    grid = Array.from({ length: SIZE }, () => Array(SIZE).fill('')); placements = {};
    for (const word of [...words].sort((a, b) => b.length - a.length)) {
      let placed = false;
      for (let attempt = 0; attempt < 500 && !placed; attempt++) {
        const [dr, dc] = DIRECTIONS[random(DIRECTIONS.length)], r = random(SIZE), c = random(SIZE);
        if (!canPlace(word, r, c, dr, dc)) continue;
        placements[word] = [];
        for (let i = 0; i < word.length; i++) {
          const y = r + i * dr, x = c + i * dc;
          grid[y][x] = word[i]; placements[word].push(key(y, x));
        }
        placed = true;
      }
      if (!placed) break;
    }
    if (Object.keys(placements).length === words.length) break;
  }
  if (Object.keys(placements).length !== words.length) throw new Error('Slova se nepodařilo rozmístit.');
  grid = grid.map(row => row.map(letter => letter || String.fromCharCode(65 + random(26))));
}

function render() {
  board.innerHTML = '';
  grid.forEach((row, r) => row.forEach((letter, c) => {
    const cell = document.createElement('button');
    cell.type = 'button'; cell.className = 'cell'; cell.textContent = letter;
    cell.dataset.row = r; cell.dataset.col = c; board.appendChild(cell);
  }));
  $('#words').innerHTML = '';
  words.forEach(word => {
    const item = document.createElement('span');
    item.className = 'word'; item.id = `word-${word}`; item.textContent = word;
    $('#words').appendChild(item);
  });
  update();
}

function update() {
  $('#progress').textContent = `${found.size} / ${words.length}`;
  found.forEach(word => placements[word]?.forEach(k => {
    const [r, c] = k.split(',').map(Number);
    board.children[r * SIZE + c]?.classList.add('found');
  }));
}

function lineTo(end) {
  const r0 = +start.dataset.row, c0 = +start.dataset.col;
  const r1 = +end.dataset.row, c1 = +end.dataset.col;
  const dy = r1 - r0, dx = c1 - c0;
  if (dy && dx && Math.abs(dy) !== Math.abs(dx)) return [];
  const steps = Math.max(Math.abs(dy), Math.abs(dx)), line = [];
  for (let i = 0; i <= steps; i++) {
    line.push(board.children[(r0 + Math.sign(dy) * i) * SIZE + c0 + Math.sign(dx) * i]);
  }
  return line;
}

function select(end) {
  if (!end?.classList.contains('cell')) return;
  const line = lineTo(end); if (!line.length) return;
  document.querySelectorAll('.selected').forEach(cell => cell.classList.remove('selected'));
  line.forEach(cell => cell.classList.add('selected')); selected = line;
  if (!startedAt) startTimer();
}

board.addEventListener('pointerdown', event => {
  const cell = event.target.closest('.cell'); if (!cell) return;
  event.preventDefault(); dragging = true; start = cell; selected = []; select(cell);
});

document.addEventListener('pointermove', event => {
  if (dragging) select(document.elementFromPoint(event.clientX, event.clientY));
});

document.addEventListener('pointerup', finish);
document.addEventListener('pointercancel', finish);

function finish() {
  if (!dragging) return;
  dragging = false;
  const text = selected.map(cell => cell.textContent).join(''), reverse = [...text].reverse().join('');
  const match = words.find(word => !found.has(word) && (word === text || word === reverse));
  if (match) {
    found.add(match);
    $(`#word-${match}`).classList.add('done');
    $('#message').textContent = `Našel(a) jsi ${match}!`;
  } else if (selected.length > 1) {
    $('#message').textContent = 'Zkus to znovu.';
  }
  selected.forEach(cell => cell.classList.remove('selected')); selected = []; start = null;
  update(); save();
  if (found.size === words.length) win();
}

function currentTime() {
  return elapsed + (startedAt ? Math.floor((Date.now() - startedAt) / 1000) : 0);
}

function startTimer() {
  if (timerId) return;
  startedAt = Date.now();
  timerId = setInterval(() => $('#timer').textContent = time(currentTime()), 500);
}

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    words, grid, placements, found: [...found], elapsed: currentTime(), running: !!startedAt
  }));
}

function load() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!data || !Array.isArray(data.words) || !Array.isArray(data.grid) || !data.placements) return false;
    words = data.words; grid = data.grid; placements = data.placements;
    found = new Set(data.found || []); elapsed = data.elapsed || 0;
    if (data.running && found.size < words.length) startTimer();
    return true;
  } catch { return false; }
}

function win() {
  if (won) return;
  won = true;
  elapsed = currentTime(); startedAt = null;
  clearInterval(timerId); timerId = null;
  $('#timer').textContent = time(elapsed);
  $('#success').classList.add('show');
  $('#message').textContent = 'Hotovo!';
  save(); confetti();
}

function confetti() {
  const canvas = $('#confetti'), ctx = canvas.getContext('2d');
  canvas.width = innerWidth; canvas.height = innerHeight;
  const colors = ['#6757e8', '#ffbd59', '#30b981', '#ff718d', '#48b8dc'];
  const pieces = Array.from({ length: 120 }, () => ({
    x: random(innerWidth), y: -random(innerHeight), speed: 2 + Math.random() * 4,
    size: 4 + random(6), color: colors[random(colors.length)]
  }));
  let frame = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(piece => {
      piece.y += piece.speed;
      ctx.fillStyle = piece.color;
      ctx.fillRect(piece.x, piece.y, piece.size, piece.size * 1.5);
    });
    if (++frame < 150) requestAnimationFrame(draw);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  draw();
}

function newGame() {
  words = [...BANK].sort(() => Math.random() - .5).slice(0, WORD_COUNT);
  found = new Set(); elapsed = 0; startedAt = null; won = false;
  clearInterval(timerId); timerId = null;
  $('#timer').textContent = '00:00';
  $('#success').classList.remove('show');
  $('#message').textContent = 'Najdi slova!';
  createGrid(); render(); save();
}

$('#newGame').addEventListener('click', newGame);

if (load()) {
  render();
  $('#timer').textContent = time(currentTime());
  if (found.size === words.length) win();
} else {
  newGame();
}
