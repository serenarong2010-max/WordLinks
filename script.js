const SIZE = 15;

const GAME_TEMPLATES = [
  {
    name: "Sugar Parade",
    tagline: "Bright and breezy with a Boston heartbeat.",
    starters: [
      { text: "BOSTON", row: 1, col: 1, direction: "across", kind: "starter-a" },
      { text: "GARDEN", row: 8, col: 10, direction: "down", kind: "starter-b" },
    ],
    bank: [
      "ORANGE", "BRIDGE", "CANDY", "TOWER", "RIBBON", "MEADOW", "DREAM", "NEON",
      "PAPER", "BERRY", "TUNNEL", "RADIO", "ARCADE", "MASON", "SUGAR", "PRAISE"
    ],
  },
  {
    name: "Harbor Pop",
    tagline: "A splashy board with plenty of crossing angles.",
    starters: [
      { text: "HARBOR", row: 2, col: 2, direction: "down", kind: "starter-a" },
      { text: "CANDY", row: 10, col: 6, direction: "across", kind: "starter-b" },
    ],
    bank: [
      "BRIGHT", "ORCHID", "RIVER", "BANNER", "MELODY", "PIZZA", "TIGER", "PUDDLE",
      "LANTERN", "GROOVE", "SPARK", "MIRROR", "BONUS", "GARDEN", "ORBIT", "BLAZE"
    ],
  },
  {
    name: "Common Thread",
    tagline: "Neon letters and neighborly overlaps.",
    starters: [
      { text: "COMMON", row: 3, col: 1, direction: "across", kind: "starter-a" },
      { text: "BRIDGE", row: 7, col: 11, direction: "down", kind: "starter-b" },
    ],
    bank: [
      "FLOWER", "DARING", "BREAD", "ORANGE", "TICKET", "CLOVER", "MOBILE", "PARK",
      "SUNSET", "FABLE", "RANDOM", "MERRY", "BOUNCE", "CINDER", "POET", "TANGLE"
    ],
  },
  {
    name: "Market Glow",
    tagline: "Spun sugar, neon signs, and lots of routes.",
    starters: [
      { text: "MARKET", row: 1, col: 8, direction: "down", kind: "starter-a" },
      { text: "RAINBOW", row: 11, col: 3, direction: "across", kind: "starter-b" },
    ],
    bank: [
      "BONNET", "TIGER", "NEARBY", "ORBIT", "BASKET", "GLAZE", "CANDOR", "DREAM",
      "GARDEN", "RIBBON", "MEADOW", "FLOWER", "PILOT", "TREAD", "SILVER", "PAPER"
    ],
  },
  {
    name: "Clover Cart",
    tagline: "A lively route from one starter to the other.",
    starters: [
      { text: "CLOVER", row: 4, col: 1, direction: "across", kind: "starter-a" },
      { text: "TROLLEY", row: 6, col: 12, direction: "down", kind: "starter-b" },
    ],
    bank: [
      "BRIDGE", "MELON", "ORANGE", "FESTIVE", "ARCADE", "BAND", "RANDOM", "GARDEN",
      "SWEET", "BLAZE", "NEON", "MIRROR", "PUDDLE", "CANDY", "DREAM", "SPARK"
    ],
  },
  {
    name: "Bakery Blues",
    tagline: "Enough frosting to make every move feel like a treat.",
    starters: [
      { text: "BAKERY", row: 2, col: 6, direction: "down", kind: "starter-a" },
      { text: "MEADOW", row: 9, col: 2, direction: "across", kind: "starter-b" },
    ],
    bank: [
      "ORANGE", "BRIGHT", "SILKY", "TUNNEL", "PEARL", "RIBBON", "DARING", "MELON",
      "PAINT", "CANDY", "LANTERN", "MERRY", "BREAD", "GLOW", "ARBOR", "TIDAL"
    ],
  },
  {
    name: "Midnight Neon",
    tagline: "A faster, shinier route through the grid.",
    starters: [
      { text: "NEON", row: 1, col: 10, direction: "across", kind: "starter-a" },
      { text: "MUSEUM", row: 8, col: 1, direction: "down", kind: "starter-b" },
    ],
    bank: [
      "BRIDGE", "GARDEN", "ORBIT", "CANDY", "PILOT", "RIBBON", "TIGER", "ORANGE",
      "MELLOW", "BANNER", "SPARK", "BLOOM", "DREAM", "PAPER", "CLOVER", "PUDDLE"
    ],
  },
];

const DIFFICULTY_ORDER = ["easy", "medium", "hard", "extreme"];
const ARCHIVE_STORAGE_KEY = "word-links-archive-v2";
const PROGRESS_STORAGE_KEY = "word-links-progress-v2";
const UI_STORAGE_KEY = "word-links-ui-v1";

const DIFFICULTY_CONFIG = {
  easy: {
    label: "Easy",
    help: "Easy gives the biggest word bank and the most guidance, so it is the best starting point if word games usually feel intimidating.",
    legalCount: 8,
    nearLegalCount: 6,
    showHints: true,
  },
  medium: {
    label: "Medium",
    help: "Medium keeps the game approachable, but trims the hint list so you still need to think a little.",
    legalCount: 6,
    nearLegalCount: 3,
    showHints: true,
  },
  hard: {
    label: "Hard",
    help: "Hard gives only a small hint list, so you will need to lean more on your own word choices.",
    legalCount: 3,
    nearLegalCount: 0,
    showHints: true,
  },
  extreme: {
    label: "Extreme",
    help: "Extreme removes the hints entirely. The rules stay the same, but the game asks you to solve it with no safety net.",
    legalCount: 0,
    nearLegalCount: 0,
    showHints: false,
  },
};

const boardEl = document.getElementById("board");
const scoreEl = document.getElementById("scoreValue");
const placedCountEl = document.getElementById("placedCount");
const connectionEl = document.getElementById("connectionState");
const draftCostEl = document.getElementById("draftCost");
const todayButtonEl = document.getElementById("todayButton");
const dateLabelEl = document.getElementById("dateLabel");
const dailyDifficultyBadgeEl = document.getElementById("dailyDifficultyBadge");
const difficultyLabelEl = document.getElementById("difficultyLabel");
const difficultyHelpEl = document.getElementById("difficultyHelp");
const statusEl = document.getElementById("statusMessage");
const wordInputEl = document.getElementById("wordInput");
const placeButtonEl = document.getElementById("placeButton");
const acrossButtonEl = document.getElementById("acrossButton");
const downButtonEl = document.getElementById("downButton");
const archivePanelEl = document.getElementById("archivePanel");
const archiveListEl = document.getElementById("archiveList");
const howToPanelEl = document.getElementById("howToPanel");
const howToBodyEl = document.getElementById("howToBody");
const howToToggleEl = document.getElementById("howToToggle");
const wordBankEl = document.getElementById("wordBank");
const placedWordsEl = document.getElementById("placedWords");
const winOverlayEl = document.getElementById("winOverlay");
const winCopyEl = document.getElementById("winCopy");

let state;

function createEmptyGrid() {
  return Array.from({ length: SIZE }, () =>
    Array.from({ length: SIZE }, () => ({ letter: "", words: new Set() }))
  );
}

function createUnionFind() {
  return {
    parent: new Map(),
    make(id) {
      this.parent.set(id, id);
    },
    find(id) {
      const p = this.parent.get(id);
      if (p === id) {
        return id;
      }
      const root = this.find(p);
      this.parent.set(id, root);
      return root;
    },
    union(a, b) {
      const ra = this.find(a);
      const rb = this.find(b);
      if (ra !== rb) {
        this.parent.set(ra, rb);
      }
    },
  };
}

function normalizeWord(value) {
  return value.toUpperCase().replace(/[^A-Z]/g, "");
}

function getStep(direction) {
  return direction === "down" ? { dr: 1, dc: 0 } : { dr: 0, dc: 1 };
}

function inBounds(row, col) {
  return row >= 0 && row < SIZE && col >= 0 && col < SIZE;
}

function createSeededRandom(seedInput) {
  let seed = 0;
  const seedText = String(seedInput);
  for (let index = 0; index < seedText.length; index += 1) {
    seed = (seed * 31 + seedText.charCodeAt(index)) >>> 0;
  }
  return () => {
    seed = (1664525 * seed + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function getLocalDateParts(date = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    weekday: "long",
  }).formatToParts(date).reduce((acc, part) => {
    if (part.type !== "literal") {
      acc[part.type] = part.value;
    }
    return acc;
  }, {});
}

function getDateKey(date = new Date()) {
  const { year, month, day } = getLocalDateParts(date);
  return `${year}-${month}-${day}`;
}

function getDayIndex(dateKey) {
  const [year, month, day] = dateKey.split("-").map(Number);
  const localNoon = new Date(year, month - 1, day, 12, 0, 0, 0);
  const epoch = new Date(1970, 0, 1, 12, 0, 0, 0);
  return Math.floor((localNoon.getTime() - epoch.getTime()) / 86400000);
}

function getWeekdayName(date = new Date()) {
  return getLocalDateParts(date).weekday || "Sunday";
}

function getDailyDifficulty(date = new Date()) {
  const weekday = getWeekdayName(date);
  if (weekday === "Monday") return "easy";
  if (weekday === "Tuesday") return "easy";
  if (weekday === "Wednesday") return "medium";
  if (weekday === "Thursday") return "medium";
  if (weekday === "Friday") return "hard";
  if (weekday === "Saturday") return "extreme";
  const rng = createSeededRandom(getDateKey(date));
  return DIFFICULTY_ORDER[Math.floor(rng() * DIFFICULTY_ORDER.length)];
}

function shuffleWithRng(array, rng) {
  const copy = [...array];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(rng() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
}

function pickTemplateForDate(dateKey) {
  const dayIndex = getDayIndex(dateKey);
  return GAME_TEMPLATES[((dayIndex % GAME_TEMPLATES.length) + GAME_TEMPLATES.length) % GAME_TEMPLATES.length];
}

function getTemplateBounds(template) {
  let minRow = Infinity;
  let minCol = Infinity;
  let maxRow = -Infinity;
  let maxCol = -Infinity;

  template.starters.forEach((starter) => {
    const step = getStep(starter.direction);
    for (let index = 0; index < starter.text.length; index += 1) {
      const row = starter.row + step.dr * index;
      const col = starter.col + step.dc * index;
      minRow = Math.min(minRow, row);
      minCol = Math.min(minCol, col);
      maxRow = Math.max(maxRow, row);
      maxCol = Math.max(maxCol, col);
    }
  });

  return {
    minRow,
    minCol,
    maxRow,
    maxCol,
    height: maxRow - minRow + 1,
    width: maxCol - minCol + 1,
  };
}

function getShiftedStarters(template, dateKey) {
  const bounds = getTemplateBounds(template);
  const dayIndex = getDayIndex(dateKey);
  const rowSlots = Math.max(1, SIZE - bounds.height + 1);
  const colSlots = Math.max(1, SIZE - bounds.width + 1);
  const variantCount = rowSlots * colSlots;
  const variantIndex = ((dayIndex % variantCount) + variantCount) % variantCount;
  const rowOffset = Math.floor(variantIndex / colSlots);
  const colOffset = variantIndex % colSlots;

  return template.starters.map((starter) => ({
    ...starter,
    row: starter.row - bounds.minRow + rowOffset,
    col: starter.col - bounds.minCol + colOffset,
  }));
}

function getArchiveStore() {
  try {
    return JSON.parse(localStorage.getItem(ARCHIVE_STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveArchiveEntry(dateKey, entry) {
  const store = getArchiveStore();
  store[dateKey] = {
    ...store[dateKey],
    ...entry,
    updatedAt: new Date().toISOString(),
  };
  try {
    localStorage.setItem(ARCHIVE_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage failures in private browsing or restricted contexts.
  }
}

function getArchiveEntry(dateKey) {
  return getArchiveStore()[dateKey] || null;
}

function getUiStore() {
  try {
    return JSON.parse(localStorage.getItem(UI_STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveUiStore(nextStore) {
  try {
    localStorage.setItem(UI_STORAGE_KEY, JSON.stringify(nextStore));
  } catch {
    // Ignore storage failures in private browsing or restricted contexts.
  }
}

function saveProgress() {
  const payload = {
    dateKey: state.dateKey,
    score: state.score,
    won: state.won,
    difficulty: state.dailyDifficulty,
    templateName: state.template.name,
  };
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage failures in private browsing or restricted contexts.
  }
}

function loadCurrentProgress() {
  try {
    return JSON.parse(localStorage.getItem(PROGRESS_STORAGE_KEY) || "null");
  } catch {
    return null;
  }
}

function buildDailyPuzzle(dateKey) {
  const date = new Date(`${dateKey}T12:00:00`);
  const template = pickTemplateForDate(dateKey);
  const dailyDifficulty = getDailyDifficulty(date);
  const bank = shuffleWithRng(template.bank, createSeededRandom(`bank:${dateKey}`));
  const starters = getShiftedStarters(template, dateKey);
  return {
    dateKey,
    date,
    template,
    starters,
    dailyDifficulty,
    bank,
  };
}

function initGame(dateKey = getDateKey()) {
  const puzzle = buildDailyPuzzle(dateKey);
  const archiveEntry = getArchiveEntry(dateKey);
  const todayKey = getDateKey();
  const uiStore = getUiStore();
  state = {
    ...puzzle,
    grid: createEmptyGrid(),
    words: [],
    unionFind: createUnionFind(),
    nextWordId: 1,
    selectedCell: { row: 1, col: 1 },
    direction: "across",
    score: 0,
    won: false,
    message: "Pick a square and start linking the board.",
    lastPreview: null,
    starterIds: [],
    archiveEntry,
    isToday: dateKey === todayKey,
    howToCollapsed: Boolean(uiStore.howToCollapsed),
  };

  puzzle.starters.forEach((starter) => {
    const word = addWordToBoard(starter.text, starter.row, starter.col, starter.direction, starter.kind, true);
    state.starterIds.push(word.id);
  });

  state.selectedCell = {
    row: puzzle.starters[0].row,
    col: puzzle.starters[0].col,
  };

  const weekday = getWeekdayName(puzzle.date);
  state.message = `${weekday}, ${state.dateKey}: ${puzzle.template.name}. ${puzzle.template.tagline}`;
  wordInputEl.value = "";
  statusEl.style.color = "";
  winOverlayEl.classList.add("hidden");
  winOverlayEl.setAttribute("aria-hidden", "true");
  updateDateLabels();
  updateHowToPanel();
  render();
}

function addWordToBoard(text, row, col, direction, kind = "bridge", isStarter = false) {
  const id = state.nextWordId;
  state.nextWordId += 1;
  state.unionFind.make(id);

  const letters = text.split("");
  const step = getStep(direction);
  const cells = [];

  letters.forEach((letter, index) => {
    const r = row + step.dr * index;
    const c = col + step.dc * index;
    const cell = state.grid[r][c];
    cell.letter = letter;
    cell.words.add(id);
    cells.push({ row: r, col: c });
  });

  const word = { id, text, row, col, direction, cells, kind, isStarter };
  state.words.push(word);
  return word;
}

function evaluatePlacement(row, col, direction, rawWord) {
  const word = normalizeWord(rawWord);
  if (!word) {
    return { valid: false, reason: "Type a word to preview." };
  }

  const step = getStep(direction);
  const cells = [];
  let overlapCount = 0;
  const crossedWordIds = new Set();

  for (let index = 0; index < word.length; index += 1) {
    const r = row + step.dr * index;
    const c = col + step.dc * index;
    if (!inBounds(r, c)) {
      return { valid: false, reason: "That word runs off the board." };
    }

    const cell = state.grid[r][c];
    const letter = word[index];
    const occupied = Boolean(cell.letter);

    if (occupied && cell.letter !== letter) {
      return { valid: false, reason: "One of the crossing letters does not match." };
    }

    if (occupied) {
      overlapCount += 1;
      cell.words.forEach((wordId) => crossedWordIds.add(wordId));
    }

    cells.push({ row: r, col: c, occupied });
  }

  if (overlapCount !== 1) {
    return { valid: false, reason: "Each move must cross exactly one existing word." };
  }

  if (crossedWordIds.size !== 1) {
    return { valid: false, reason: "The move must cross exactly one word, not a cluster." };
  }

  return {
    valid: true,
    word,
    cells,
    crossedWordId: [...crossedWordIds][0],
    scoreCost: 10 + word.length,
  };
}

function placeCurrentWord() {
  if (state.won) {
    return;
  }

  const rawWord = wordInputEl.value;
  const preview = evaluatePlacement(state.selectedCell.row, state.selectedCell.col, state.direction, rawWord);
  if (!preview.valid) {
    setStatus(preview.reason, true);
    return;
  }

  const placedWord = addWordToBoard(
    preview.word,
    state.selectedCell.row,
    state.selectedCell.col,
    state.direction
  );
  state.unionFind.union(placedWord.id, preview.crossedWordId);
  state.score += preview.scoreCost;
  wordInputEl.value = "";
  state.selectedCell = { row: state.selectedCell.row, col: state.selectedCell.col };
  setStatus(`Placed ${preview.word}. It cost ${preview.scoreCost} points.`, false);
  saveProgress();
  checkWin();
  render();
}

function checkWin() {
  const starterA = state.starterIds[0];
  const starterB = state.starterIds[1];
  if (state.unionFind.find(starterA) === state.unionFind.find(starterB)) {
    state.won = true;
    winOverlayEl.classList.remove("hidden");
    winOverlayEl.setAttribute("aria-hidden", "false");
    winCopyEl.textContent = `You linked the starter words for ${state.score} points. Open the archive to revisit earlier puzzles, or come back tomorrow for a new daily board.`;
    setStatus("Connection complete.", false);
    saveArchiveEntry(state.dateKey, {
      solved: true,
      bestScore: Math.min(state.archiveEntry?.bestScore ?? Infinity, state.score),
      lastSolvedScore: state.score,
      difficulty: state.dailyDifficulty,
      templateName: state.template.name,
    });
    saveProgress();
  }
}

function setStatus(message, isError = false) {
  state.message = message;
  statusEl.textContent = message;
  statusEl.style.color = isError ? "#c92b57" : "";
}

function getPreview() {
  const rawWord = wordInputEl.value;
  const word = normalizeWord(rawWord);
  if (!word || !state.selectedCell) {
    return null;
  }
  return evaluatePlacement(state.selectedCell.row, state.selectedCell.col, state.direction, word);
}

function findLegalPlacements(word) {
  const placements = [];
  ["across", "down"].forEach((direction) => {
    for (let row = 0; row < SIZE; row += 1) {
      for (let col = 0; col < SIZE; col += 1) {
        const placement = evaluatePlacement(row, col, direction, word);
        if (placement.valid) {
          placements.push({ row, col, direction, placement });
        }
      }
    }
  });
  return placements;
}

function chooseSuggestionPlacement(word) {
  const placements = findLegalPlacements(word);
  if (!placements.length) {
    return null;
  }
  return placements[Math.floor(Math.random() * Math.min(placements.length, 4))];
}

function renderBoard() {
  const preview = getPreview();
  state.lastPreview = preview;
  const previewCells = new Map();
  const previewCross = new Set();
  let overlapIndex = -1;

  if (preview && preview.valid) {
    overlapIndex = preview.cells.findIndex((candidate) => state.grid[candidate.row][candidate.col].letter);
    preview.cells.forEach((cell, index) => {
      previewCells.set(`${cell.row},${cell.col}`, true);
      if (index === overlapIndex) {
        previewCross.add(`${cell.row},${cell.col}`);
      }
    });
  } else if (preview && preview.cells) {
    preview.cells.forEach((cell) => {
      previewCells.set(`${cell.row},${cell.col}`, false);
    });
  }

  boardEl.innerHTML = "";
  for (let row = 0; row < SIZE; row += 1) {
    for (let col = 0; col < SIZE; col += 1) {
      const cell = state.grid[row][col];
      const button = document.createElement("button");
      button.type = "button";
      button.className = "cell";
      button.setAttribute("role", "gridcell");
      button.dataset.row = String(row);
      button.dataset.col = String(col);

      const isSelected = state.selectedCell && state.selectedCell.row === row && state.selectedCell.col === col;
      const isPreviewed = previewCells.has(`${row},${col}`);
      const isValidPreview = preview && preview.valid && isPreviewed;
      const isInvalidPreview = preview && !preview.valid && isPreviewed;
      const isCross = preview && preview.valid && previewCross.has(`${row},${col}`);

      if (cell.letter) {
        button.classList.add("filled");
        if (cell.words.size > 1) {
          button.classList.add("shared");
        } else {
          const wordId = [...cell.words][0];
          const word = state.words.find((item) => item.id === wordId);
          if (word?.kind === "starter-a") {
            button.classList.add("starter-a");
          } else if (word?.kind === "starter-b") {
            button.classList.add("starter-b");
          } else {
            button.classList.add("placed");
          }
        }
      } else {
        button.classList.add("empty");
      }

      if (isValidPreview) {
        button.classList.add("preview-valid");
      }

      if (isInvalidPreview) {
        button.classList.add("preview-invalid");
      }

      if (isCross) {
        button.classList.add("cross");
      }

      if (isSelected) {
        button.classList.add("selected");
      }

      button.textContent = cell.letter || "";
      button.addEventListener("click", () => {
        state.selectedCell = { row, col };
        render();
        wordInputEl.focus();
      });
      boardEl.appendChild(button);
    }
  }
}

function renderPlacedWords() {
  placedWordsEl.innerHTML = "";
  state.words.forEach((word) => {
    const pill = document.createElement("div");
    pill.className = `placed-pill ${word.kind === "bridge" ? "bridge" : word.kind}`;
    pill.innerHTML = `${word.text}<span>${word.direction === "across" ? "→" : "↓"} ${word.text.length + 10}</span>`;
    placedWordsEl.appendChild(pill);
  });
}

function renderWordBank() {
  wordBankEl.innerHTML = "";
  const config = DIFFICULTY_CONFIG[state.dailyDifficulty] || DIFFICULTY_CONFIG.medium;

  if (!config.showHints) {
    const note = document.createElement("p");
    note.className = "hint-copy";
    note.textContent = "Hints are off in Extreme mode. You will need to solve the board with no word bank.";
    wordBankEl.appendChild(note);
    return;
  }

  const candidates = shuffleWithRng(state.bank, createSeededRandom(`hints:${state.dateKey}:${state.dailyDifficulty}`));
  const legal = [];
  const nearLegal = [];

  candidates.forEach((word) => {
    const placements = findLegalPlacements(word);
    if (placements.length) {
      legal.push({ word, placements });
    } else if (word.length >= 4) {
      nearLegal.push(word);
    }
  });

  const items = [...legal.slice(0, config.legalCount), ...nearLegal.slice(0, config.nearLegalCount)]
    .slice(0, config.legalCount + config.nearLegalCount);
  if (!items.length) {
    const empty = document.createElement("p");
    empty.className = "hint-copy";
    empty.textContent = "No hints fit this board right now. Try a different anchor square or direction.";
    wordBankEl.appendChild(empty);
    return;
  }

  items.forEach((item) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "bank-chip";
    if (typeof item === "string") {
      chip.innerHTML = `${item} <small>${item.length}</small>`;
      chip.addEventListener("click", () => {
        wordInputEl.value = item;
        setStatus(`Typed ${item}. Choose a square and direction to test it.`, false);
        render();
        wordInputEl.focus();
      });
    } else {
      const { word, placements } = item;
      chip.innerHTML = `${word} <small>${word.length} · hint</small>`;
      chip.addEventListener("click", () => {
        const suggestion = placements[0] || chooseSuggestionPlacement(word);
        if (!suggestion) {
          return;
        }
        state.selectedCell = { row: suggestion.row, col: suggestion.col };
        state.direction = suggestion.direction;
        wordInputEl.value = word;
        setStatus(`Suggested placement for ${word} is highlighted.`, false);
        render();
        wordInputEl.focus();
      });
    }
    wordBankEl.appendChild(chip);
  });
}

function renderStats() {
  scoreEl.textContent = String(state.score);
  placedCountEl.textContent = String(state.words.length);
  connectionEl.textContent = state.won ? "Linked" : "Not linked yet";

  const draftWord = normalizeWord(wordInputEl.value);
  draftCostEl.textContent = draftWord ? `${10} + ${draftWord.length}` : "10 + 0";

  acrossButtonEl.classList.toggle("active", state.direction === "across");
  downButtonEl.classList.toggle("active", state.direction === "down");
  const config = DIFFICULTY_CONFIG[state.dailyDifficulty] || DIFFICULTY_CONFIG.medium;
  difficultyLabelEl.textContent = config.label;
  difficultyHelpEl.textContent = config.help;
  dailyDifficultyBadgeEl.textContent = config.label;
  if (state.isToday) {
    dateLabelEl.textContent = `Today’s puzzle · ${state.dateKey}`;
  } else {
    dateLabelEl.textContent = `${state.dateKey} archive`;
  }
}

function render() {
  statusEl.textContent = state.message;
  renderStats();
  renderBoard();
  renderPlacedWords();
  renderWordBank();
  renderArchive();
  updateHowToPanel();
}

function formatArchiveDate(dateKey) {
  const date = new Date(`${dateKey}T12:00:00`);
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(date);
}

function getArchiveDates(limit = 14) {
  const today = new Date();
  const dates = [];
  for (let offset = 0; offset < limit; offset += 1) {
    const date = new Date(today);
    date.setDate(today.getDate() - offset);
    dates.push(getDateKey(date));
  }
  return dates;
}

function renderArchive() {
  archiveListEl.innerHTML = "";

  getArchiveDates().forEach((dateKey) => {
    const entry = getArchiveEntry(dateKey);
    const puzzle = buildDailyPuzzle(dateKey);
    const item = document.createElement("button");
    item.type = "button";
    item.className = "archive-item";
    const status = entry?.solved
      ? `Solved · best ${entry.bestScore}`
      : dateKey === getDateKey() ? "Today" : "Unplayed";
    item.innerHTML = `
      <span class="archive-item-date">${formatArchiveDate(dateKey)}</span>
      <span class="archive-item-meta">${puzzle.dailyDifficulty} · ${status}</span>
    `;
    item.addEventListener("click", () => {
      initGame(dateKey);
      render();
    });
    archiveListEl.appendChild(item);
  });
}

function updateDateLabels() {
  const config = DIFFICULTY_CONFIG[state.dailyDifficulty] || DIFFICULTY_CONFIG.medium;
  dailyDifficultyBadgeEl.textContent = config.label;
  difficultyLabelEl.textContent = config.label;
  difficultyHelpEl.textContent = config.help;
  if (state.isToday) {
    dateLabelEl.textContent = `Today’s puzzle · ${state.dateKey}`;
  } else {
    dateLabelEl.textContent = `${state.dateKey} archive`;
  }
}

function updateHowToPanel() {
  if (!howToPanelEl || !howToBodyEl || !howToToggleEl) {
    return;
  }
  howToPanelEl.classList.toggle("collapsed", state.howToCollapsed);
  howToBodyEl.classList.toggle("collapsed", state.howToCollapsed);
  howToToggleEl.textContent = state.howToCollapsed ? "Expand" : "Minimize";
  howToToggleEl.setAttribute("aria-expanded", String(!state.howToCollapsed));
}

function moveSelectionBy(deltaRow, deltaCol) {
  const nextRow = Math.max(0, Math.min(SIZE - 1, state.selectedCell.row + deltaRow));
  const nextCol = Math.max(0, Math.min(SIZE - 1, state.selectedCell.col + deltaCol));
  state.selectedCell = { row: nextRow, col: nextCol };
  render();
}

boardEl.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    moveSelectionBy(0, -1);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    moveSelectionBy(0, 1);
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    moveSelectionBy(-1, 0);
  } else if (event.key === "ArrowDown") {
    event.preventDefault();
    moveSelectionBy(1, 0);
  }
});

wordInputEl.addEventListener("input", () => {
  const normalized = normalizeWord(wordInputEl.value);
  if (wordInputEl.value !== normalized) {
    wordInputEl.value = normalized;
  }
  renderStats();
  renderBoard();
});

wordInputEl.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    placeCurrentWord();
  }
});

placeButtonEl.addEventListener("click", placeCurrentWord);

acrossButtonEl.addEventListener("click", () => {
  state.direction = "across";
  render();
  wordInputEl.focus();
});

downButtonEl.addEventListener("click", () => {
  state.direction = "down";
  render();
  wordInputEl.focus();
});

todayButtonEl.addEventListener("click", () => {
  initGame(getDateKey());
});

howToToggleEl.addEventListener("click", () => {
  state.howToCollapsed = !state.howToCollapsed;
  saveUiStore({ ...getUiStore(), howToCollapsed: state.howToCollapsed });
  updateHowToPanel();
});

initGame();
