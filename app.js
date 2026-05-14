// Матрица уровня 20х20 (0 - пусто, 1 - закрашено)
const levelSolution = [
  [0, 1, 0, 0, 0, 1, 1, 1, 0, 0, 0, 1, 0, 1, 0, 0, 1, 1, 1, 0], // 1
  [0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 0], // 2
  [0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 1, 1, 1, 0], // 3
  [0, 1, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0], // 4
  [0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0], // 5
  [0, 0, 0, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0], // 6
  [0, 0, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0], // 7
  [0, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0], // 8
  [0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0], // 9
  [1, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 1], // 10
  [1, 1, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 1, 1], // 11
  [1, 1, 1, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 1, 1, 1], // 12
  [1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 1, 1, 1, 1], // 13
  [1, 1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1], // 14
  [1, 1, 1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1], // 15
  [1, 1, 1, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1], // 16
  [1, 1, 1, 1, 0, 0, 1, 0, 1, 0, 0, 1, 1, 1, 0, 0, 1, 0, 1, 0], // 17
  [1, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0], // 18
  [1, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0], // 19
  [1, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 1, 1, 1, 0, 0, 1, 1, 1, 0]  // 20
];

// Массив для хранения текущих кликов игрока (изначально всё пусто - нули)
let playerBoard = Array(20).fill(null).map(() => Array(20).fill(0));

const grid = document.getElementById('grid');

// Генерируем 400 клеток
for (let row = 0; row < 20; row++) {
  for (let col = 0; col < 20; col++) {
    const cell = document.createElement('div');
    cell.classList.add('cell');
    
    // Привязываем координаты к каждой клетке
    cell.dataset.row = row;
    cell.dataset.col = col;

    // ЛЕВЫЙ КЛИК — закрашивание (фиолетовый)
    cell.addEventListener('click', () => {
      // Если на клетке стоит крестик, не даем её закрасить
      if (cell.classList.contains('crossed')) return;

      cell.classList.toggle('filled');
      playerBoard[row][col] = cell.classList.contains('filled') ? 1 : 0;
      
      // Проверяем, выиграл ли игрок
      checkWin();
    });

    // ПРАВЫЙ КЛИК — ставим крестик (X)
    cell.addEventListener('contextmenu', (e) => {
      e.preventDefault(); // Отменяем стандартное всплывающее меню браузера
      
      // Если клетка уже закрашена фиолетовым, не даем ставить крестик
      if (cell.classList.contains('filled')) return;

      cell.classList.toggle('crossed');
    });

    grid.appendChild(cell);
  }
}


// Функция проверки победы
function checkWin() {
  for (let r = 0; r < 20; r++) {
    for (let c = 0; c < 20; c++) {
      // Если хоть одна клетка не совпадает с решением — выходим из функции
      if (playerBoard[r][c] !== levelSolution[r][c]) {
        return;
      }
    }
  }
  
  // Если код дошел до этой строчки — все 400 клеток совпали!
  alert('🎉 ПОЗДРАВЛЯЕМ! Вы разгадали алмазный кроссворд!');
}

// Функция для подсчета групп закрашенных клеток
function generateHints(arr) {
  const hints = [];
  let count = 0;
  for (let val of arr) {
    if (val === 1) {
      count++;
    } else {
      if (count > 0) {
        hints.push(count);
        count = 0;
      }
    }
  }
  if (count > 0) hints.push(count);
  return hints.length === 0 ? [0] : hints;
}

// Выводим левые подсказки (по строкам)
const leftHintsContainer = document.getElementById('left-hints');
for (let r = 0; r < 20; r++) {
  const rowHints = generateHints(levelSolution[r]);
  const rowDiv = document.createElement('div');
  rowDiv.classList.add('left-hint-row');
  
  rowHints.forEach(num => {
    const span = document.createElement('span');
    span.classList.add('hint-num');
    span.textContent = num;
    rowDiv.appendChild(span);
  });
  leftHintsContainer.appendChild(rowDiv);
}

// Выводим верхние подсказки (по колонкам)
const topHintsContainer = document.getElementById('top-hints');
for (let c = 0; c < 20; c++) {
  // Собираем колонку в отдельный массив
  const colArray = [];
  for (let r = 0; r < 20; r++) {
    colArray.push(levelSolution[r][c]);
  }
  
  const colHints = generateHints(colArray);
  const colDiv = document.createElement('div');
  colDiv.classList.add('top-hint-col');
  
  colHints.forEach(num => {
    const span = document.createElement('span');
    span.classList.add('hint-num');
    span.textContent = num;
    colDiv.appendChild(span);
  });
  topHintsContainer.appendChild(colDiv);
}


// Находим элементы меню и ВСЕХ четырёх экранов
const gameSelect = document.getElementById('game-select');
const nonogramScreen = document.getElementById('nonogram-screen');
const snakeScreen = document.getElementById('snake-screen');
const tetrisScreen = document.getElementById('tetris-screen');
const minesweeperScreen = document.getElementById('minesweeper-screen');

// Создаем массив из всех экранов, чтобы было удобно ими управлять
const allScreens = [nonogramScreen, snakeScreen, tetrisScreen, minesweeperScreen];

// Функция, которая прячет ВООБЩЕ ВСЕ игры с экрана
function hideAllScreens() {
  allScreens.forEach(screen => {
    if (screen) screen.classList.add('hidden');
  });
}

// Отслеживаем выбор игры в выпадающем меню
gameSelect.addEventListener('change', (event) => {
  const selectedGame = event.target.value;

  // Сначала намертво прячем всё, что было открыто
  hideAllScreens();

  // А теперь включаем только ту игру, которую выбрал пользователь
  if (selectedGame === 'nonogram') {
    nonogramScreen.classList.remove('hidden');
  } else if (selectedGame === 'snake') {
    snakeScreen.classList.remove('hidden');
    initSnakeGame(); // Запускаем поле Змейки
  } else if (selectedGame === 'tetris') {
    tetrisScreen.classList.remove('hidden');
    // Сюда мы в будущем добавим запуск Тетриса!
  } else if (selectedGame === 'minesweeper') {
    minesweeperScreen.classList.remove('hidden');
    // Сюда мы в будущем добавим запуск Сапёра!
  }
});

// Настройки игры Змейка
let snake = [[10, 7], [10, 6], [10, 5]]; // Начальные координаты тела [[строка, колонка], ...]
let direction = 'RIGHT'; // Куда изначально ползет змейка
let food = [5, 5]; // Координаты еды [строка, колонка]
let snakeInterval = null; // Тут будет жить таймер движения

function initSnakeGame() {
  // Каждые 200 миллисекунд змейка делает один шаг
  if (snakeInterval) clearInterval(snakeInterval);
  
  // Сбрасываем змейку в начальное состояние при каждом открытии
  snake = [[10, 7], [10, 6], [10, 5]];
  direction = 'RIGHT';
  generateFood();

  // Запускаем бесконечный цикл движения
  snakeInterval = setInterval(gameLoop, 200);
}

// Главный цикл игры, который крутится по таймеру
function gameLoop() {
  moveSnake();
  drawSnakeGame();
}

// Функция отрисовки змейки и еды на сетке
function drawSnakeGame() {
  const snakeGrid = document.getElementById('snake-grid');
  snakeGrid.innerHTML = ''; // Полностью очищаем поле перед каждым кадром

  // Строим сетку 20 на 15 заново
  for (let r = 0; r < 20; r++) {
    for (let c = 0; c < 15; c++) {
      const cell = document.createElement('div');
      cell.classList.add('snake-cell');

      // Проверяем, является ли эта клетка головой
      if (snake[0][0] === r && snake[0][1] === c) {
        cell.classList.add('snake-head');
      } 
      // Проверяем, является ли клетка телом
      else if (snake.some(segment => segment[0] === r && segment[1] === c)) {
        cell.classList.add('snake-body');
      } 
      // Проверяем, лежит ли тут еда
      else if (food[0] === r && food[1] === c) {
        cell.classList.add('snake-food');
      }

      snakeGrid.appendChild(cell);
    }
  }
}

// Функция движения змейки
function moveSnake() {
  // Берём текущие координаты головы
  let headX = snake[0][0];
  let headY = snake[0][1];

  // Вычисляем, где будет голова на следующем шаге
  if (direction === 'RIGHT') headY++;
  if (direction === 'LEFT') headY--;
  if (direction === 'UP') headX--;
  if (direction === 'DOWN') headX++;

  // Телепортация сквозь стены (если врезались в край — вылезаем с другой стороны)
  if (headX < 0) headX = 19;
  if (headX > 19) headX = 0;
  if (headY < 0) headY = 14;
  if (headY > 14) headY = 0;

  // Проверяем, врезалась ли голова в собственное тело
  // Мы смотрим, совпадают ли новые координаты головы с любым из сегментов хвоста
  const bitItself = snake.some(segment => segment[0] === headX && segment[1] === headY);
  
  if (bitItself) {
    // Останавливаем таймер движения
    clearInterval(snakeInterval);
    // Меняем заголовок, чтобы сообщить игроку о проигрыше
    const resetBtn = document.getElementById('reset-btn');
    resetBtn.textContent = '💥 КРАШ! Начать заново?';
    resetBtn.style.backgroundColor = '#e74c3c'; // Меняем цвет кнопки на красный
    return; // Выходим из функции, шага не происходит
  }

  const newHead = [headX, headY];
  snake.unshift(newHead);

  if (headX === food[0] && headY === food[1]) {
    generateFood();
  } else {
    snake.pop();
  }
}

// Слушаем нажатия стрелочек на клавиатуре, чтобы рулить змейкой
window.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowUp' && direction !== 'DOWN') direction = 'UP';
  if (e.key === 'ArrowDown' && direction !== 'UP') direction = 'DOWN';
  if (e.key === 'ArrowLeft' && direction !== 'RIGHT') direction = 'LEFT';
  if (e.key === 'ArrowRight' && direction !== 'LEFT') direction = 'RIGHT';
});

// Функция создания случайной еды на поле
function generateFood() {
  food = [
    Math.floor(Math.random() * 20), // Случайная строка от 0 до 19
    Math.floor(Math.random() * 15)  // Случайная колонка от 0 до 14
  ];
}

// Наш универсальный сброс для двух игр
const resetBtn = document.getElementById('reset-btn');
resetBtn.addEventListener('click', () => {
  const selectedGame = document.getElementById('game-select').value;

  if (selectedGame === 'nonogram') {
    const cells = document.querySelectorAll('.cell');
    cells.forEach(cell => cell.classList.remove('filled', 'crossed'));
    playerBoard = Array(20).fill(null).map(() => Array(20).fill(0));
  } else if (selectedGame === 'snake') {
    initSnakeGame();
    resetBtn.textContent = '🔄 Начать заново';
    resetBtn.style.backgroundColor = '#7b2cbf';
  }
});

