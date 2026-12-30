const periodSettings = {
  week: { size: 5, label: "WEEKLY", step: "week" },
  month: { size: 5, label: "MONTHLY", step: "month" },
  year: { size: 5, label: "YEARLY", step: "year" },
};

const categories = {
  care: "Self care",
  body: "Body",
  people: "People",
  home: "Home",
  growth: "Growth",
  focus: "Focus",
  joy: "For fun",
};

const goalIdeas = {
  week: [
    { id: "lunch-break", title: "Take a proper lunch break", category: "care" },
    { id: "read-pages", title: "Read for 15 minutes", category: "growth" },
    { id: "long-walk", title: "Go for a 20-minute walk", category: "body" },
    { id: "reach-out", title: "Message someone I miss", category: "people" },
    { id: "new-recipe", title: "Try a new recipe", category: "joy" },
    { id: "stretch", title: "Stretch after waking up", category: "body" },
  ],
  month: [
    { id: "try-class", title: "Try a class I've been curious about", category: "growth" },
    { id: "weekday-walk", title: "Take three after-work walks", category: "body" },
    { id: "call-friend", title: "Call a friend, just to catch up", category: "people" },
    { id: "read-book", title: "Finish a book I actually enjoy", category: "growth" },
    { id: "clear-drawer", title: "Sort out one messy drawer", category: "home" },
    { id: "solo-date", title: "Take myself on a little date", category: "care" },
    { id: "make-supper", title: "Make a new weeknight supper", category: "joy" },
    { id: "early-night", title: "Have one properly early night", category: "care" },
    { id: "outside-lunch", title: "Eat lunch somewhere outside", category: "body" },
    { id: "photo-album", title: "Print a few favourite photos", category: "home" },
    { id: "learn-something", title: "Spend an hour learning something", category: "growth" },
  ],
  year: [
    { id: "weekend-away", title: "Plan a weekend somewhere new", category: "joy" },
    { id: "creative-hobby", title: "Give a creative hobby a real go", category: "growth" },
    { id: "regular-catchup", title: "Make a little catch-up a tradition", category: "people" },
    { id: "garden", title: "Grow something, even something small", category: "home" },
    { id: "favourite-place", title: "Return to a place I love", category: "joy" },
    { id: "try-swim", title: "Try a new way to move", category: "body" },
    { id: "cook-favourites", title: "Learn three new favourite meals", category: "home" },
    { id: "museum-day", title: "Spend an afternoon at a museum", category: "joy" },
    { id: "write-note", title: "Write a proper thank-you note", category: "people" },
    { id: "make-space", title: "Make one corner feel more like home", category: "home" },
    { id: "read-outside", title: "Read a whole book outdoors", category: "growth" },
    { id: "day-without-plans", title: "Keep a day blissfully unplanned", category: "care" },
    { id: "new-neighbourhood", title: "Wander around a new neighbourhood", category: "joy" },
    { id: "ask-for-help", title: "Ask for help when I need it", category: "care" },
    { id: "volunteer", title: "Give a little time to a good cause", category: "people" },
    { id: "sunrise", title: "Watch one sunrise without rushing", category: "care" },
    { id: "share-skill", title: "Teach someone something I know", category: "growth" },
    { id: "dance", title: "Dance around to a favourite song", category: "body" },
  ],
};

const rewards = [
  { id: "favourite-coffee", title: "A favourite coffee", description: "A small, lovely pause in your day.", cost: 120, symbol: "☕", art: "" },
  { id: "slow-morning", title: "A slow morning", description: "An hour with nowhere you need to be.", cost: 260, symbol: "☼", art: "art-coral" },
  { id: "little-adventure", title: "A little adventure", description: "Pick somewhere new and go explore.", cost: 400, symbol: "↗", art: "art-blue" },
];

const bucketItems = [
  { id: "watch-sunrise", title: "Watch a sunrise somewhere new", detail: "Bring a warm drink and take your time.", age: "family", risk: "low", cost: "free", category: "care" },
  { id: "park-picnic", title: "Have a picnic in a new park", detail: "Pack a few favourite snacks.", age: "family", risk: "low", cost: "low", category: "joy" },
  { id: "sleep-under-stars", title: "Sleep under the stars", detail: "A backyard counts. So does a blanket fort.", age: "family", risk: "low", cost: "low", category: "joy" },
  { id: "make-short-film", title: "Make a tiny film with friends", detail: "Phone camera, big premiere energy.", age: "family", risk: "low", cost: "free", category: "people" },
  { id: "volunteer-day", title: "Volunteer for a local cause", detail: "An afternoon can make a difference.", age: "family", risk: "low", cost: "free", category: "people" },
  { id: "pottery-class", title: "Try a pottery class", detail: "Make something wonky and wonderful.", age: "family", risk: "low", cost: "medium", category: "growth" },
  { id: "train-trip", title: "Take a train somewhere new", detail: "Pick a stop and see what you find.", age: "family", risk: "low", cost: "high", category: "joy" },
  { id: "hike-trail", title: "Hike a local trail", detail: "Choose a route that suits your pace.", age: "teen", risk: "medium", cost: "free", category: "body" },
  { id: "camping-night", title: "Go camping for a night", detail: "Borrow the gear before you buy it.", age: "family", risk: "medium", cost: "medium", category: "joy" },
  { id: "live-music", title: "See live music in a small venue", detail: "Find a local band you have never heard.", age: "teen", risk: "medium", cost: "medium", category: "joy" },
  { id: "kayak-lesson", title: "Take a beginner kayaking lesson", detail: "Go with an instructor and proper gear.", age: "teen", risk: "high", cost: "medium", category: "body" },
  { id: "climbing-session", title: "Try indoor rock climbing", detail: "Learn the ropes with a qualified instructor.", age: "teen", risk: "high", cost: "medium", category: "body" },
  { id: "zipline", title: "Try a zipline adventure", detail: "Pick a reputable operator and follow their guidance.", age: "teen", risk: "high", cost: "high", category: "joy" },
  { id: "solo-day-trip", title: "Plan a solo day trip", detail: "Choose a place that feels comfortable to explore.", age: "adult", risk: "medium", cost: "high", category: "care" },
  { id: "open-mic", title: "Share something at an open mic", detail: "A poem, a song, or a funny story.", age: "teen", risk: "low", cost: "low", category: "growth" },
  { id: "fun-run", title: "Join a friendly fun run", detail: "Walk, jog, or cheer someone on.", age: "family", risk: "medium", cost: "low", category: "body" },
];

const filterLabels = {
  age: { family: "All ages", teen: "13+", adult: "18+" },
  risk: { low: "Low risk", medium: "Medium risk", high: "High risk" },
  cost: { free: "Free", low: "Low cost", medium: "Some cost", high: "Splurge" },
};

const storageKey = "bingoals-state-v1";
const boardElement = document.querySelector("#bingo-board");
const periodLabel = document.querySelector("#period-label");
const progressLabel = document.querySelector("#progress-label");
const progressBar = document.querySelector("#progress-bar");
const progressFill = document.querySelector("#progress-fill");
const lineLabel = document.querySelector("#line-label");
const starCount = document.querySelector("#star-count");
const nextRewardLabel = document.querySelector("#next-reward-label");
const rewardProgressBar = document.querySelector("#reward-progress-bar");
const rewardProgressFill = document.querySelector("#reward-progress-fill");
const rewardProgressCaption = document.querySelector("#reward-progress-caption");
const rewardGrid = document.querySelector("#reward-grid");
const bucketList = document.querySelector("#bucket-list");
const bucketCount = document.querySelector("#bucket-count");
const todayButton = document.querySelector("#today-button");
const goalDialog = document.querySelector("#goal-dialog");
const goalForm = document.querySelector("#goal-form");
const goalTitleInput = document.querySelector("#goal-title");
const toast = document.querySelector("#toast");
const celebration = document.querySelector("#celebration");
const soundToggle = document.querySelector("#sound-toggle");
const soundLabel = document.querySelector("#sound-label");

const currentDate = new Date();
let currentPeriod = "week";
let pendingSlot = null;
let toastTimeout;
let state = loadState();
let soundEnabled = state.soundEnabled !== false;
let audioContext;

function localDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function weekStart(date) {
  const start = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const day = start.getDay() || 7;
  start.setDate(start.getDate() - day + 1);
  return start;
}

function periodKey(period, date) {
  if (period === "week") return `${period}:${localDateKey(weekStart(date))}`;
  if (period === "month") return `${period}:${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
  return `${period}:${date.getFullYear()}`;
}

function currentKey(period) {
  return periodKey(period, new Date());
}

function loadState() {
  const starterPeriod = periodKey("week", currentDate);

  try {
    const saved = localStorage.getItem(storageKey);
    if (!saved) {
      return {
        points: 175,
        boards: {},
        redemptions: [],
        starterPeriod,
        theme: "primary",
        soundEnabled: true,
      };
    }

    const parsed = JSON.parse(saved);
    if (
      !parsed ||
      typeof parsed.points !== "number" ||
      !parsed.boards ||
      typeof parsed.boards !== "object" ||
      !Array.isArray(parsed.redemptions)
    ) {
      throw new Error("Saved Bingoals progress has an unexpected format.");
    }
    if (!["primary", "berry", "garden"].includes(parsed.theme)) parsed.theme = "primary";
    if (typeof parsed.soundEnabled !== "boolean") parsed.soundEnabled = true;
    return parsed;
  } catch (error) {
    console.error("Bingoals could not load saved progress.", error);
    return {
      points: 175,
      boards: {},
      redemptions: [],
      starterPeriod,
    };
  }
}

function saveState() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch (error) {
    console.error("Bingoals could not save progress.", error);
    showToast("Your browser couldn't save this change. Try a local web server.");
  }
}

function createBoard(period, key) {
  const size = periodSettings[period].size;
  const total = size * size;
  const center = Math.floor(total / 2);
  const openSlots = new Set([4, 8, 16, 20]);
  const isStarter = period === "week" && key === state.starterPeriod;
  const ideas = [...goalIdeas[period]];
  const extras = [
    ...goalIdeas.week,
    ...goalIdeas.month,
    ...goalIdeas.year,
    ...bucketItems.map((item) => ({ id: `bucket-${item.id}`, title: item.title, category: item.category })),
  ].filter((idea) => !ideas.some((existing) => existing.title === idea.title));

  while (ideas.length < total - 1 - openSlots.size) {
    const extra = extras.shift();
    if (!extra) break;
    ideas.push(extra);
  }

  let ideaIndex = 0;

  const tiles = Array.from({ length: total }, (_, index) => {
    if (index === center) {
      return { id: "free", kind: "free", done: true };
    }
    if (openSlots.has(index)) return null;

    const idea = ideas[ideaIndex];
    ideaIndex += 1;
    if (!idea) return null;
    return { ...idea, kind: "goal", done: isStarter && index < 3 };
  });

  const completedGoalIds = isStarter
    ? tiles.filter((tile) => tile && tile.kind === "goal" && tile.done).map((tile) => tile.id)
    : [];

  return {
    tiles,
    earnedGoalIds: completedGoalIds,
    earnedLineIds: [],
  };
}

function upgradeBoard(board, period, key) {
  if (board.tiles.length === periodSettings[period].size ** 2) return board;

  const expanded = createBoard(period, key);
  const previousGoals = board.tiles.filter((tile) => tile && tile.kind === "goal");
  const goalSlots = expanded.tiles
    .map((tile, index) => (tile && tile.kind === "goal" ? index : -1))
    .filter((index) => index !== -1);

  previousGoals.forEach((tile, index) => {
    if (index < goalSlots.length) expanded.tiles[goalSlots[index]] = tile;
  });
  expanded.earnedGoalIds = Array.isArray(board.earnedGoalIds) ? board.earnedGoalIds : [];
  expanded.earnedLineIds = Array.isArray(board.earnedLineIds) ? board.earnedLineIds : [];
  return expanded;
}

function getBoard() {
  const key = periodKey(currentPeriod, currentDate);
  if (!state.boards[key]) {
    state.boards[key] = createBoard(currentPeriod, key);
  } else {
    state.boards[key] = upgradeBoard(state.boards[key], currentPeriod, key);
  }
  return state.boards[key];
}

function formatPeriod(date) {
  if (currentPeriod === "year") return new Intl.DateTimeFormat("en", { year: "numeric" }).format(date);
  if (currentPeriod === "month") return new Intl.DateTimeFormat("en", { month: "long", year: "numeric" }).format(date);

  const start = weekStart(date);
  const end = new Date(start);
  end.setDate(start.getDate() + 6);
  const sameMonth = start.getMonth() === end.getMonth();
  const sameYear = start.getFullYear() === end.getFullYear();
  const startFormat = new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    ...(sameYear ? {} : { year: "numeric" }),
  });
  const endFormat = new Intl.DateTimeFormat("en", {
    ...(sameMonth && sameYear ? {} : { month: "short" }),
    day: "numeric",
    year: "numeric",
  });
  return `${startFormat.format(start)} – ${endFormat.format(end)}`;
}

function getLines(size) {
  const lines = [];
  for (let row = 0; row < size; row += 1) {
    lines.push({ id: `row-${row}`, indices: Array.from({ length: size }, (_, column) => row * size + column) });
  }
  for (let column = 0; column < size; column += 1) {
    lines.push({ id: `column-${column}`, indices: Array.from({ length: size }, (_, row) => row * size + column) });
  }
  lines.push({
    id: "diagonal-down",
    indices: Array.from({ length: size }, (_, index) => index * size + index),
  });
  lines.push({
    id: "diagonal-up",
    indices: Array.from({ length: size }, (_, index) => index * size + (size - index - 1)),
  });
  return lines;
}

function completedLines(board) {
  const size = periodSettings[currentPeriod].size;
  return getLines(size).filter((line) =>
    line.indices.every((index) => {
      const tile = board.tiles[index];
      return tile && (tile.kind === "free" || tile.done);
    }),
  );
}

function renderBoard() {
  const key = periodKey(currentPeriod, currentDate);
  const board = getBoard();
  const size = periodSettings[currentPeriod].size;
  const filledGoals = board.tiles.filter((tile) => tile && tile.kind === "goal");
  const completedGoals = filledGoals.filter((tile) => tile.done).length;
  const percent = filledGoals.length ? Math.round((completedGoals / filledGoals.length) * 100) : 0;
  const lines = completedLines(board);

  document.querySelectorAll(".timeframe-tab").forEach((tab) => {
    const selected = tab.dataset.period === currentPeriod;
    tab.classList.toggle("is-selected", selected);
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });

  document.querySelector("#board-panel").setAttribute("aria-labelledby", `tab-${currentPeriod}`);
  boardElement.style.setProperty("--columns", size);
  boardElement.setAttribute("aria-label", `${periodSettings[currentPeriod].label.toLowerCase()} goals bingo card, ${size} by ${size}`);
  periodLabel.textContent = formatPeriod(currentDate);
  progressLabel.textContent = `${completedGoals} of ${filledGoals.length} goals checked off`;
  progressBar.setAttribute("aria-valuenow", String(percent));
  progressFill.style.width = `${percent}%`;
  const lineIcon = document.createElement("span");
  lineIcon.setAttribute("aria-hidden", "true");
  lineIcon.textContent = "✳";
  lineLabel.replaceChildren(
    lineIcon,
    document.createTextNode(` ${lines.length ? `${lines.length} ${lines.length === 1 ? "line" : "lines"} made!` : "No lines yet"}`),
  );
  todayButton.hidden = key === currentKey(currentPeriod);

  const previousLabel = currentPeriod === "week" ? "week" : currentPeriod === "month" ? "month" : "year";
  document.querySelector("#previous-period").setAttribute("aria-label", `Previous ${previousLabel}`);
  document.querySelector("#next-period").setAttribute("aria-label", `Next ${previousLabel}`);

  boardElement.replaceChildren(
    ...board.tiles.map((tile, index) => {
      if (tile && tile.kind === "free") {
        const freeTile = document.createElement("div");
        freeTile.className = "free-tile";
        freeTile.setAttribute("aria-label", "Free square. It counts toward a line.");
        const spark = document.createElement("span");
        spark.className = "free-spark";
        spark.setAttribute("aria-hidden", "true");
        spark.textContent = "✳";
        const label = document.createElement("span");
        label.className = "free-label";
        label.textContent = "FREE";
        freeTile.append(spark, label);
        return freeTile;
      }

      const button = document.createElement("button");
      button.type = "button";
      button.dataset.index = String(index);

      if (!tile) {
        button.className = "goal-tile tile-open";
        button.setAttribute("aria-label", "Add a goal to this open square");
        const plus = document.createElement("span");
        plus.className = "open-plus";
        plus.setAttribute("aria-hidden", "true");
        plus.textContent = "+";
        const label = document.createElement("span");
        label.className = "open-label";
        label.textContent = "Make it yours";
        button.append(plus, label);
        return button;
      }

      button.className = `goal-tile${tile.done ? " is-complete" : ""}`;
      button.setAttribute("aria-pressed", String(tile.done));
      button.setAttribute("aria-label", `${tile.title}, ${categories[tile.category] || "Goal"}, ${tile.done ? "completed" : "not completed"}. Activate to ${tile.done ? "reopen" : "complete"}.`);
      const title = document.createElement("span");
      title.className = "tile-title";
      title.textContent = tile.title;
      const mark = document.createElement("span");
      mark.className = "tile-mark";
      mark.setAttribute("aria-hidden", "true");
      mark.textContent = "✓";
      button.append(title, mark);
      return button;
    }),
  );

  renderWallet();
  renderBucketList();
}

function renderWallet() {
  starCount.textContent = state.points.toLocaleString("en");
  const nextReward = rewards.find((reward) => reward.cost > state.points);
  if (nextReward) {
    const priorThreshold = [...rewards].reverse().find((reward) => reward.cost <= state.points);
    const base = priorThreshold ? priorThreshold.cost : 0;
    const percent = Math.min(100, Math.round(((state.points - base) / (nextReward.cost - base)) * 100));
    nextRewardLabel.textContent = `${nextReward.cost - state.points} stars to ${nextReward.title.toLowerCase()}.`;
    rewardProgressFill.style.width = `${percent}%`;
    rewardProgressBar.setAttribute("aria-valuenow", String(percent));
    rewardProgressCaption.textContent = `${state.points} of ${nextReward.cost} stars`;
  } else {
    nextRewardLabel.textContent = "Your next little treat is all yours to choose.";
    rewardProgressFill.style.width = "100%";
    rewardProgressBar.setAttribute("aria-valuenow", "100");
    rewardProgressCaption.textContent = "You can redeem any reward below.";
  }

  rewardGrid.replaceChildren(
    ...rewards.map((reward) => {
      const card = document.createElement("article");
      card.className = "reward-card";
      const head = document.createElement("div");
      head.className = "reward-card-head";
      const art = document.createElement("span");
      art.className = `reward-art ${reward.art}`;
      art.setAttribute("aria-hidden", "true");
      art.textContent = reward.symbol;
      const title = document.createElement("h3");
      title.textContent = reward.title;
      head.append(art, title);

      const description = document.createElement("p");
      description.textContent = reward.description;

      const bottom = document.createElement("div");
      bottom.className = "reward-card-bottom";
      const cost = document.createElement("span");
      cost.className = "reward-cost";
      cost.textContent = `${reward.cost} stars`;
      const redeem = document.createElement("button");
      redeem.className = "redeem-button";
      redeem.type = "button";
      redeem.dataset.reward = reward.id;
      redeem.disabled = state.points < reward.cost;
      redeem.textContent = redeem.disabled ? "Keep going" : "Choose this";
      redeem.setAttribute("aria-label", `${redeem.disabled ? "Earn more stars for" : "Redeem"} ${reward.title} for ${reward.cost} stars`);
      bottom.append(cost, redeem);
      card.append(head, description, bottom);
      return card;
    }),
  );

  const latest = state.redemptions[state.redemptions.length - 1];
  const latestReward = latest && rewards.find((reward) => reward.id === latest.rewardId);
  document.querySelector("#redemption-note").textContent = latestReward
    ? `Last little treat: ${latestReward.title}. More than one little win is allowed.`
    : "No pressure to save up, and no wrong reward to pick.";
}

function renderBucketList() {
  const ageFilter = document.querySelector("#filter-age").value;
  const riskFilter = document.querySelector("#filter-risk").value;
  const costFilter = document.querySelector("#filter-cost").value;
  const ageRank = { family: 0, teen: 13, adult: 18 };
  const selectedAge = ageFilter === "all" ? Infinity : ageRank[ageFilter];
  const items = bucketItems.filter((item) =>
    ageRank[item.age] <= selectedAge &&
    (riskFilter === "all" || item.risk === riskFilter) &&
    (costFilter === "all" || item.cost === costFilter),
  );

  bucketCount.textContent = `${items.length} ${items.length === 1 ? "idea" : "ideas"}`;
  bucketList.replaceChildren(...items.map((item) => {
    const card = document.createElement("article");
    card.className = "bucket-card";

    const icon = document.createElement("span");
    icon.className = "bucket-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = ["✳", "↗", "☼", "♡"][bucketItems.indexOf(item) % 4];

    const copy = document.createElement("div");
    copy.className = "bucket-copy";
    const title = document.createElement("h3");
    title.textContent = item.title;
    const detail = document.createElement("p");
    detail.textContent = item.detail;
    const tags = document.createElement("div");
    tags.className = "bucket-tags";
    for (const [type, value] of [["age", item.age], ["risk", item.risk], ["cost", item.cost]]) {
      const tag = document.createElement("span");
      tag.className = `bucket-tag tag-${type}-${value}`;
      tag.textContent = filterLabels[type][value];
      tags.append(tag);
    }
    copy.append(title, detail, tags);

    const addButton = document.createElement("button");
    addButton.className = "bucket-add";
    addButton.type = "button";
    addButton.dataset.bucketItem = item.id;
    addButton.setAttribute("aria-label", `Add ${item.title} to your bingo card`);
    addButton.textContent = "+";
    card.append(icon, copy, addButton);
    return card;
  }));
}

function applyTheme(theme) {
  state.theme = theme;
  document.body.dataset.theme = theme;
  document.querySelectorAll(".theme-swatch").forEach((swatch) => {
    const selected = swatch.dataset.theme === theme;
    swatch.classList.toggle("is-selected", selected);
    swatch.setAttribute("aria-pressed", String(selected));
  });
  saveState();
}

function playSound(kind) {
  if (!soundEnabled) return;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;
  if (!audioContext) audioContext = new AudioContextClass();
  if (audioContext.state === "suspended") void audioContext.resume();

  const patterns = {
    check: [523.25],
    add: [659.25, 783.99],
    bingo: [523.25, 659.25, 783.99, 1046.5],
    reward: [783.99, 987.77],
  };
  const start = audioContext.currentTime;

  patterns[kind].forEach((frequency, index) => {
    const oscillator = audioContext.createOscillator();
    const volume = audioContext.createGain();
    const noteStart = start + index * 0.085;
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(frequency, noteStart);
    volume.gain.setValueAtTime(0.0001, noteStart);
    volume.gain.exponentialRampToValueAtTime(0.11, noteStart + 0.018);
    volume.gain.exponentialRampToValueAtTime(0.0001, noteStart + 0.16);
    oscillator.connect(volume);
    volume.connect(audioContext.destination);
    oscillator.start(noteStart);
    oscillator.stop(noteStart + 0.17);
  });
}

function renderSoundToggle() {
  soundToggle.setAttribute("aria-pressed", String(soundEnabled));
  soundToggle.setAttribute("aria-label", `Turn sound effects ${soundEnabled ? "off" : "on"}`);
  soundLabel.textContent = soundEnabled ? "Sound on" : "Sound off";
}

function showToast(message) {
  window.clearTimeout(toastTimeout);
  toast.textContent = message;
  toast.classList.add("is-visible");
  toastTimeout = window.setTimeout(() => toast.classList.remove("is-visible"), 2700);
}

function celebrate() {
  const colors = ["#d8ee8b", "#d78b70", "#8daf9b", "#e7c86d", "#f7f5e9"];
  const pieces = Array.from({ length: 24 }, (_, index) => {
    const piece = document.createElement("span");
    const angle = (Math.PI * 2 * index) / 24;
    const distance = 90 + Math.random() * 170;
    piece.className = "confetti-bit";
    piece.style.left = `${50 + Math.cos(angle) * 4}%`;
    piece.style.background = colors[index % colors.length];
    piece.style.setProperty("--drift", `${Math.cos(angle) * distance}px`);
    piece.style.setProperty("--fall", `${Math.sin(angle) * distance + 90}px`);
    piece.style.setProperty("--spin", `${Math.round(Math.random() * 400 - 200)}deg`);
    piece.style.animationDelay = `${Math.random() * 100}ms`;
    return piece;
  });
  celebration.replaceChildren(...pieces);
  window.setTimeout(() => celebration.replaceChildren(), 1100);
}

function openGoalDialog(slot) {
  pendingSlot = slot;
  goalForm.reset();
  goalDialog.showModal();
  window.requestAnimationFrame(() => goalTitleInput.focus());
}

function addGoal() {
  const board = getBoard();
  const slot = board.tiles.findIndex((tile) => tile === null);
  if (slot === -1) {
    showToast("Every square has a goal. Pick another time frame to make room.");
    return;
  }
  openGoalDialog(slot);
}

document.querySelectorAll(".timeframe-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    currentPeriod = tab.dataset.period;
    currentDate.setTime(Date.now());
    renderBoard();
  });
});

document.querySelector(".timeframe-tabs").addEventListener("keydown", (event) => {
  if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
  event.preventDefault();
  const tabs = [...document.querySelectorAll(".timeframe-tab")];
  const selectedIndex = tabs.findIndex((tab) => tab.dataset.period === currentPeriod);
  const offset = event.key === "ArrowRight" ? 1 : -1;
  tabs[(selectedIndex + offset + tabs.length) % tabs.length].click();
  tabs[(selectedIndex + offset + tabs.length) % tabs.length].focus();
});

document.querySelector("#previous-period").addEventListener("click", () => {
  if (currentPeriod === "week") currentDate.setDate(currentDate.getDate() - 7);
  if (currentPeriod === "month") moveCalendarPeriod(-1, "month");
  if (currentPeriod === "year") moveCalendarPeriod(-1, "year");
  renderBoard();
});

document.querySelector("#next-period").addEventListener("click", () => {
  if (currentPeriod === "week") currentDate.setDate(currentDate.getDate() + 7);
  if (currentPeriod === "month") moveCalendarPeriod(1, "month");
  if (currentPeriod === "year") moveCalendarPeriod(1, "year");
  renderBoard();
});

function moveCalendarPeriod(offset, unit) {
  const preferredDay = currentDate.getDate();
  if (unit === "month") {
    currentDate.setDate(1);
    currentDate.setMonth(currentDate.getMonth() + offset);
  } else {
    currentDate.setDate(1);
    currentDate.setFullYear(currentDate.getFullYear() + offset);
  }
  const lastDay = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  currentDate.setDate(Math.min(preferredDay, lastDay));
}

todayButton.addEventListener("click", () => {
  currentDate.setTime(Date.now());
  renderBoard();
});

document.querySelector("#add-goal-top").addEventListener("click", addGoal);

soundToggle.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  state.soundEnabled = soundEnabled;
  saveState();
  renderSoundToggle();
  if (soundEnabled) playSound("add");
});

document.querySelectorAll(".theme-swatch").forEach((swatch) => {
  swatch.addEventListener("click", () => applyTheme(swatch.dataset.theme));
});

["#filter-age", "#filter-risk", "#filter-cost"].forEach((selector) => {
  document.querySelector(selector).addEventListener("change", renderBucketList);
});

document.querySelector("#clear-filters").addEventListener("click", () => {
  document.querySelector("#filter-age").value = "all";
  document.querySelector("#filter-risk").value = "all";
  document.querySelector("#filter-cost").value = "all";
  renderBucketList();
});

bucketList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-bucket-item]");
  if (!button) return;
  const idea = bucketItems.find((item) => item.id === button.dataset.bucketItem);
  if (!idea) return;

  const board = getBoard();
  const slot = board.tiles.findIndex((tile) => tile === null);
  if (slot === -1) {
    showToast("Your card is full. Choose another time frame to make room.");
    return;
  }

  board.tiles[slot] = {
    id: `bucket-${idea.id}-${Date.now()}`,
    kind: "goal",
    title: idea.title,
    category: idea.category,
    done: false,
  };
  saveState();
  renderBoard();
  playSound("add");
  showToast("Added to your card. Adventure unlocked!");
});

boardElement.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-index]");
  if (!button) return;
  const index = Number(button.dataset.index);
  const board = getBoard();
  const tile = board.tiles[index];

  if (!tile) {
    openGoalDialog(index);
    return;
  }

  tile.done = !tile.done;
  let starsEarned = 0;
  if (tile.done && !board.earnedGoalIds.includes(tile.id)) {
    board.earnedGoalIds.push(tile.id);
    state.points += 25;
    starsEarned += 25;
  }

  const newLines = completedLines(board).filter((line) => !board.earnedLineIds.includes(line.id));
  if (newLines.length) {
    board.earnedLineIds.push(...newLines.map((line) => line.id));
    state.points += 100 * newLines.length;
    starsEarned += 100 * newLines.length;
  }

  saveState();
  renderBoard();
  if (newLines.length) {
    playSound("bingo");
    celebrate();
    showToast(`Bingo! ${newLines.length > 1 ? `${newLines.length} lines` : "A whole line"} — +${starsEarned} stars.`);
  } else if (tile.done && starsEarned) {
    playSound("check");
    showToast(`One good thing, done. +${starsEarned} stars.`);
  } else if (!tile.done) {
    showToast("Square reopened. Take it at your pace.");
  } else {
    showToast("You've already earned stars for this square.");
  }
});

goalForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = goalTitleInput.value.trim();
  if (!title || pendingSlot === null) return;

  const board = getBoard();
  board.tiles[pendingSlot] = {
    id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    kind: "goal",
    title,
    category: document.querySelector("#goal-category").value,
    done: false,
  };
  pendingSlot = null;
  saveState();
  goalDialog.close();
  renderBoard();
  playSound("add");
  showToast("Your goal is on the card. You’ve got this.");
});

document.querySelector("#dialog-close").addEventListener("click", () => goalDialog.close());

goalDialog.addEventListener("click", (event) => {
  if (event.target === goalDialog) goalDialog.close();
});

rewardGrid.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-reward]");
  if (!button) return;
  const reward = rewards.find((item) => item.id === button.dataset.reward);
  if (!reward || state.points < reward.cost) return;

  state.points -= reward.cost;
  state.redemptions.push({ rewardId: reward.id, date: new Date().toISOString() });
  saveState();
  renderWallet();
  playSound("reward");
  showToast(`${reward.title} — consider it yours.`);
});

applyTheme(state.theme || "primary");
renderSoundToggle();
renderBoard();
