const PRESETS = {
  physics: {
    original: "E = mc² — Energy equals mass times the speed of light squared.",
    ja: "E = mc² — エネルギーは質量と光速度の2乗の積に等しい。",
    es: "E = mc² — La energía es igual a la masa por la velocidad de la luz al cuadrado.",
    fr: "E = mc² — L'énergie est égale à la masse fois la vitesse de la lumière au carré."
  },
  geometry: {
    original: "Pythagorean Theorem: a² + b² = c² for right triangles.",
    ja: "三平方の定理：直角三角形では a² + b² = c²。",
    es: "Teorema de Pitágoras: a² + b² = c² en triángulos rectángulos.",
    fr: "Théorème de Pythagore : a² + b² = c² pour les triangles rectangles."
  },
  history: {
    original: "1969: Apollo 11 completed the first crewed Moon landing.",
    ja: "1969年：アポロ11号が人類初の有人月面着陸を達成。",
    es: "1969: El Apolo 11 completó el primer alunizaje tripulado.",
    fr: "1969 : Apollo 11 a réalisé le premier alunissage habité."
  }
};

const FLAVOR_LABELS = {
  butter: "🧈 Classic Butter",
  honey: "🍯 Golden Honey",
  dorayaki: "🥞 Dorayaki Red Bean"
};

const LANG_PREFIX = {
  ja: "[日本語] ",
  es: "[Español] ",
  fr: "[Français] "
};

const noteInput = document.getElementById("note-input");
const flavorSelect = document.getElementById("flavor-select");
const languageSelect = document.getElementById("language-select");
const zeroSugarToggle = document.getElementById("zero-sugar-toggle");
const errorMsg = document.getElementById("error-msg");
const toastBtn = document.getElementById("toast-btn");
const eatBtn = document.getElementById("eat-btn");
const breadSlice = document.getElementById("bread-slice");
const breadBadges = document.getElementById("bread-badges");
const breadText = document.getElementById("bread-text");
const sliceCountEl = document.getElementById("slice-count");
const memorizedList = document.getElementById("memorized-list");
const clearTrayBtn = document.getElementById("clear-tray-btn");
const breakBanner = document.getElementById("break-banner");
const dismissBreakBtn = document.getElementById("dismiss-break-btn");
const bellBtn = document.getElementById("bell-btn");

let activePresetKey = null;
let currentToast = null;
let slicesEaten = 0;

function playBellChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.5);
  } catch {
    // Audio playback is optional in restricted browsers.
  }
}

function resolveToastedText(rawText, lang) {
  if (lang === "original") return rawText;
  if (activePresetKey && PRESETS[activePresetKey]?.original === rawText) {
    return PRESETS[activePresetKey][lang];
  }
  return `${LANG_PREFIX[lang]}${rawText}`;
}

function renderBadges(flavor, lang, zeroSugar) {
  breadBadges.innerHTML = "";
  const badges = [FLAVOR_LABELS[flavor]];
  if (lang !== "original") badges.push(`🌐 ${lang.toUpperCase()}`);
  if (zeroSugar) badges.push("✨ Zero-Sugar Crispy");

  badges.forEach((label) => {
    const span = document.createElement("span");
    span.className = "badge";
    span.textContent = label;
    breadBadges.appendChild(span);
  });
}

document.querySelectorAll(".preset-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    const key = chip.dataset.preset;
    activePresetKey = key;
    noteInput.value = PRESETS[key].original;
    errorMsg.classList.add("hidden");
  });
});

noteInput.addEventListener("input", () => {
  if (activePresetKey && noteInput.value !== PRESETS[activePresetKey].original) {
    activePresetKey = null;
  }
});

toastBtn.addEventListener("click", () => {
  const raw = noteInput.value.trim();
  if (!raw) {
    errorMsg.textContent = "Please enter a study note or pick a preset first!";
    errorMsg.classList.remove("hidden");
    return;
  }

  errorMsg.classList.add("hidden");
  toastBtn.disabled = true;
  toastBtn.textContent = "⏳ Scanning & Toasting (1.5s)...";
  breadSlice.classList.add("toasting");

  setTimeout(() => {
    const flavor = flavorSelect.value;
    const lang = languageSelect.value;
    const zeroSugar = zeroSugarToggle.checked;
    const toastedText = resolveToastedText(raw, lang);

    breadSlice.className = `bread-slice flavor-${flavor}`;
    renderBadges(flavor, lang, zeroSugar);
    breadText.textContent = toastedText;

    currentToast = { text: toastedText, flavor: FLAVOR_LABELS[flavor] };
    eatBtn.disabled = false;
    toastBtn.disabled = false;
    toastBtn.textContent = "🍞 Scan & Toast Bread";
  }, 600);
});

eatBtn.addEventListener("click", () => {
  if (!currentToast) return;

  slicesEaten += 1;
  sliceCountEl.textContent = String(slicesEaten);

  if (memorizedList.querySelector(".tray-empty")) {
    memorizedList.innerHTML = "";
  }

  const item = document.createElement("li");
  item.textContent = `${currentToast.flavor}: ${currentToast.text}`;
  memorizedList.prepend(item);

  currentToast = null;
  eatBtn.disabled = true;
  breadSlice.className = "bread-slice empty";
  breadBadges.innerHTML = "";
  breadText.textContent = "Yum! Memorized! Toast another note whenever you're ready.";

  if (slicesEaten % 3 === 0) {
    breakBanner.classList.remove("hidden");
    playBellChime();
  }
});

clearTrayBtn.addEventListener("click", () => {
  memorizedList.innerHTML = '<li class="tray-empty">No slices eaten yet. Toast a note and take a bite!</li>';
});

dismissBreakBtn.addEventListener("click", () => {
  breakBanner.classList.add("hidden");
});

bellBtn.addEventListener("click", playBellChime);
