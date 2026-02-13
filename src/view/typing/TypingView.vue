<template>

  <div class="typing-container animate-fade-in" @click="focusTyping">
    <div class="progress-wrapper">
      <div class="progress-bar" :style="{ width: (timeLeft / duration) * 100 + '%' }"></div>
    </div>

    <div class="main-content">
      <div class="top-bar">
        <div class="bar-section left">
          <div class="mode-dropdown-container" v-if="!started">
            <div class="dropdown">
              <button class="dropdown-trigger" @click.stop="toggleDropdown">
                <i :class="currentMode === 'time' ? 'bi bi-clock-history' : 'bi bi-chat-left-text'" class="me-2"></i>
                <span>{{ currentMode }} <i
                    :class="!showDropdown ? 'bi bi-chevron-down' : 'bi bi-chevron-up'"></i></span>
              </button>
              <ul v-if="showDropdown" class="custom-dropdown-menu">
                <li @click="setMode('times')"><i class="bi bi-clock-history me-2"></i> time</li>
                <li @click="setMode('words')"><i class="bi bi-chat-left-text me-2"></i> words</li>
              </ul>
            </div>
          </div>

          <div class="mode-selector" v-if="!started">
            <button v-for="opt in currentOptions" :key="opt" @click.stop="changeLimit(opt)"
              :class="{ limit: activeLimit === opt }">
              {{ opt }}
            </button>
            <button @click="isModalModeValue = true">
              <i class="bi bi-pencil"></i>
            </button>
          </div>
        </div>

        <div class="bar-section center">
          <div v-if="!started" class="timer-display inactive">
            <div v-if="currentMode == 'times'">
              <h3 class="fw-bold mode-limit">{{ timeLeft }}s</h3>
            </div>
            <div v-if="currentMode == 'words'">
              <h3 class="fw-bold mode-limit">{{ wordType }}words</h3>
            </div>
          </div>
          <div v-else class="live-display">
            <div v-if="currentMode == 'times'">
              <h3 class="fw-bold mode-limit">{{ timeLeft }}s</h3>
            </div>
            <div v-if="currentMode == 'words'">
              <h3 class="fw-bold mode-limit">{{ wordType }}words</h3>
            </div>
          </div>
        </div>

        <div class="bar-section right">
          <button class="icon-btn" title="Settings">
            <i class="bi bi-gear-fill"></i>
          </button>
        </div>
      </div>

      <div class="typing-box-wrapper">
        <div class="text-area h-100" ref="textArea">
          <span v-for="(char, index) in displayChars" :key="index" :class="getCharClass(index)" class="char">
            {{ char }}
          </span>
        </div>
        <input ref="hiddenInput" class="hidden-input" autocomplete="off" />
      </div>

      <div class="footer-controls mt-5">
        <base-button class="btn-restart" @click.stop="refreshText">
          <i class="bi bi-arrow-counterclockwise"></i>
          <span class="restart-hint">restart</span>
        </base-button>
      </div>
    </div>
  </div>
  <div v-if="isModalModeValue">
    <base-modal @close="isModalModeValue = false" :title="`Input value you want to typing`">
      <template #body>
        <base-input v-model="modeValueCustome" :error="errorInput"
          :placeholder="currentMode == 'times' ? 'Please Input time (s)' : 'Please Input word'"></base-input>
      </template>
      <template #footer>
        <base-button @click="handleCustomeModeValue">Ok</base-button>
      </template>
    </base-modal>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from "vue";
import { useTypingStore } from "@/stores/typing";
import { useRouter } from "vue-router";
import { useTypingText } from "@/composable/useTypingText";
import { nextTick } from "vue";

const router = useRouter();
const typingStore = useTypingStore();

const textArea = ref(null);

const fullWordList = ref([]);
const currentChunk = ref([]);
let chunkIndex = 0;
/* ================= BLOCK TEXT ================= */
const { currentText, generateWordList } = useTypingText();
const chars = computed(() => currentText.value.split(""));

/* ================= STATE ================= */

const currentIndex = ref(0);
const userInput = ref([]);

const correct = ref(0);
const wrong = ref(0);

const started = ref(false);
const finished = ref(false);

const totalKeystrokes = ref(0);

const showDropdown = ref(false);
const currentMode = ref('times');

const isModalModeValue = ref(false);
const modeValueCustome = ref('');
const modeValue = ref(30);

let isValid = ref(true);
const errorInput = ref('');

/* ================= BLOCK STATE MODE TYPING ================= */
const options = {
  times: [15, 30, 60, 120,],
  words: [10, 25, 50, 100,]
};

const currentOptions = computed(() => options[currentMode.value]);
const activeLimit = ref(25);
const duration = ref(60);
const timeLeft = ref(duration.value);
const wordType = ref(25);
let timer = null;

// tracker time line
let timelineTimer = null;
let lastCorrect = 0;

/* ================= EXTRA STATE ================= */
const extraChars = ref(0);
const missedChars = ref(0);
const timelines = ref([]);

const settings = ref({
  punctuation: true,
  numbers: false,
});

const hiddenInput = ref(null);

// ================= BLOCK MODE ================= 

// validate mode
watch(modeValueCustome, () => {
  if (currentMode.value === "words") {
    if (modeValueCustome.value <= 100) {
      errorInput.value = "មិនអាចតូចជាង 100 ពាក្យ";
      isValid = false;
    }
    else {
      errorInput.value = "";
      isValid = true;
    }
  }
  if (currentMode.value === "times") {
    if (modeValueCustome.value <= 120) {
      errorInput.value = "មិនអាចតូចជាង 120 វិនាទី";
      isValid = false;
    } else {
      errorInput.value = "";
      isValid = true;
    }
  }
})

function toggleDropdown() {
  showDropdown.value = !showDropdown.value;
}

function setMode(mode) {
  currentMode.value = mode;
  activeLimit.value = options[mode][1];
  if (mode === "times") {
    duration.value = activeLimit.value;
  }

  if (mode === "words") {
    // duration.value = 0;
    // timeLeft.value = 0;
    wordType.value = activeLimit.value;
  }

  refreshText();

  showDropdown.value = false;
  hiddenInput.value.focus();
}

function changeLimit(val) {
  const num = Number(val);
  activeLimit.value = num;
  modeValue.value = num;

  if (currentMode.value === 'times') {
    duration.value = num;
    timeLeft.value = num;
  }

  if (currentMode.value === 'words') {
    wordType.value = num;
    refreshText();
  }

  hiddenInput.value.focus();
}


function handleCustomeModeValue() {

  // if (!isValid.value) {
  //   return;
  // }
  const num = Number(modeValueCustome.value);

  if (!isNaN(num) && num > 0) {
    changeLimit(num);
  }
  isModalModeValue.value = false;
  hiddenInput.value.focus();
}

function refreshText() {
  if (currentMode.value === "words") {

    fullWordList.value = generateWordList(modeValue.value);

    chunkIndex = 0;

    nextTick(() => {
      loadNextChunk();
    });

  } else if (currentMode.value === "times") {

    // generate BIG list for time mode
    fullWordList.value = generateWordList(timeLeft.value);
  }

  chunkIndex = 0;

  nextTick(() => {
    loadNextChunk();
  });

  restart();
  hiddenInput.value.focus();
}

async function loadNextChunk() {

  if (chunkIndex >= fullWordList.value.length && currentMode.value === 'words') {
    finishTest();
    return;
  }

  let temp = [];
  let startIndex = chunkIndex;

  while (chunkIndex < fullWordList.value.length) {

    temp.push(fullWordList.value[chunkIndex]);

    currentText.value = temp.join(" ");

    await nextTick();

    if (isOverThreeLines()) {

      temp.pop();
      currentText.value = temp.join(" ");
      break;
    }

    chunkIndex++;
  }

  // exact jump
  chunkIndex = startIndex + temp.length;

  currentChunk.value = temp;
}

function isOverThreeLines() {

  if (!textArea.value) return false;

  const el = textArea.value;

  const lineHeight = parseFloat(
    getComputedStyle(el).lineHeight
  );

  return el.scrollHeight > lineHeight * 3.5;
}

watch([currentMode, modeValue], () => {
  saveModeToLocalStorage();
})

// ================= calculate minute ================
function calculateMinutes() {
  const minutes = (duration.value - timeLeft.value) / 60;
  return Math.max(0, minutes);
}

// display char
const displayChars = computed(() => {
  const base = [...chars.value];

  // add extra typed chars
  if (userInput.value.length > chars.value.length) {
    const extras = userInput.value.slice(chars.value.length);
    return base.concat(extras);
  }

  return base;
});

const wpm = computed(() => {
  const minutes = calculateMinutes();
  // protect kom oy crash when minute <=0

  if (minutes <= 0) return 0;

  // Math.max kom oy number < 0, Max.round = bong kut lek
  return Math.max(0, Math.round(correct.value / 5 / minutes));
});

// -----> fine accurancy
const accuracy = computed(() => {
  if (totalKeystrokes.value === 0) return 0;
  return Math.round((correct.value / totalKeystrokes.value) * 100);
});

const rawWpm = computed(() => {
  const minutes = calculateMinutes();
  if (minutes <= 0) return 0;
  return Math.round((totalKeystrokes.value / 5) / minutes);
});

const consistency = computed(() => {
  if (timelines.value.length < 2) return 0;
  const bursts = timelines.value.map(t => t.burst);
  const avg =
    bursts.reduce((a, b) => a + b, 0) / bursts.length;
  const variance =
    bursts.reduce((a, b) => a + Math.pow(b - avg, 2), 0) / bursts.length;
  let result = 100 - Math.sqrt(variance) * 5;

  // Fix NaN and limit 0-100
  if (isNaN(result)) result = 100;

  if (result > 100) result = 100;
  if (result < 0) result = 0;

  return Math.round(result);
});

/* ================= START TIMER ================= */

function startTimer() {
  if (started.value) return;

  started.value = true;

  if (currentMode.value === 'times') {
    timer = setInterval(() => {
      if (timeLeft.value > 0) {
        timeLeft.value--;
      } else {
        finishTest();
      }
    }, 1000);
  }

  if (currentMode.value === 'words') {
    timer = setInterval(() => {
      duration.value++;
    }, 1000);
  }


  // Timeline tracker (every second)
  timelineTimer = setInterval(() => {
    const typed = Math.max(0, correct.value - lastCorrect);

    // track typing every secound
    timelines.value.push({
      second: duration.value - timeLeft.value,
      wpm: Math.round(typed * 12),
      errors: wrong.value,
      burst: typed,
    });

    lastCorrect = correct.value;
  }, 1000);
}

/* ================= KEYBOARD ================= */

function handleKey(e) {
  totalKeystrokes.value++;

  if (finished.value) return;
  if (timeLeft.value < 0) return;

  // Prevent page scroll when pressing space
  if (e.code === "Space") {
    e.preventDefault();
  }

  startTimer();

  // handle backspace
  if (e.key === "Backspace") {
    if (currentIndex.value > 0) {
      currentIndex.value--;

      const removed = userInput.value.pop();

      if (removed === chars.value[currentIndex.value]) {
        correct.value--;
      } else {
        wrong.value--;
      }
    }
    return;
  }

  /* Allow only 1 character (space included) */
  if (e.key.length !== 1) return;

  userInput.value.push(e.key);

  if (e.key === chars.value[currentIndex.value]) {
    correct.value++;
  } else {
    wrong.value++;
  }

  currentIndex.value++;

  if (currentIndex.value >= chars.value.length) {
    if (currentMode.value === "words") {

      currentIndex.value = 0;
      userInput.value = [];

      nextTick(() => {
        loadNextChunk();
      });
      return;
    }

    if (currentMode.value === "times") {
      currentIndex.value = 0;
      userInput.value = [];

      nextTick(() => {
        loadNextChunk();
      });

      return;
    }
  }
}

/* ================= STYLE CLASS ================= */

function getCharClass(index) {
  if (index >= chars.value.length) {
    return "extra";
  }

  if (index < currentIndex.value) {
    return userInput.value[index] === chars.value[index] ? "correct" : "wrong";
  }

  if (index === currentIndex.value) {
    return "active";
  }

  return "";
}

/* ================= FINISH ================= */
const finishTest = async () => {
  if (finished.value) return;
  finished.value = true;

  clearInterval(timer);
  clearInterval(timelineTimer);

  const totalExpected = chars.value.length;
  const totalTyped = userInput.value.length;

  // Missed = not typed correctly
  const missed = Math.max(0, totalExpected - totalTyped);

  // Extra = typed more than text
  const extra = Math.max(0, totalTyped - totalExpected);

  missedChars.value = missed;
  extraChars.value = extra;

  /* ================= RESULT ================= */

  const result = {
    mode: currentMode.value,
    mode_value: JSON.stringify(modeValue.value),
    duration: duration.value,

    wpm: wpm.value,
    raw_wpm: rawWpm.value,
    accuracy: accuracy.value,

    consistency: consistency.value,

    correct_chars: correct.value,
    incorrect_chars: wrong.value,

    extra_chars: extra,
    missed_chars: missed,

    timelines: timelines.value,
    setting: settings.value,
  };

  /* ================= SAVE ================= */

  localStorage.setItem(
    "resultTyping",
    JSON.stringify(result)
  );
  localStorage.setItem(
    "timeLine",
    JSON.stringify(timelines.value)
  );
  saveModeToLocalStorage();
  router.push("/typing-result");
  try {
    await typingStore.createTyping(result);
  } catch (err) {
    console.log("Typing API Error:", err);
  }
};

// ================= SAVE MODE ===============
function saveModeToLocalStorage() {
  const modeData = {
    mode: currentMode.value,
    modeLimit: activeLimit.value
  };
  localStorage.setItem("saveMode", JSON.stringify(modeData));
}

/* ================= CONTROL ================= */

function restart() {
  clearInterval(timer);
  clearInterval(timelineTimer);

  totalKeystrokes.value = 0;

  currentIndex.value = 0;
  userInput.value = [];

  correct.value = 0;
  wrong.value = 0;

  extraChars.value = 0;
  missedChars.value = 0;

  timelines.value = [];

  lastCorrect = 0;

  timeLeft.value = duration.value;

  started.value = false;
  finished.value = false;
}

function focusTyping() {
  hiddenInput.value.focus();
}

/* ================= LIFE CYCLE ================= */

onMounted(() => {
  hiddenInput.value.focus();
  hiddenInput.value.addEventListener("keydown", handleKey);
  window.addEventListener('click', () => showDropdown.value = false);

  const saveMode = JSON.parse(localStorage.getItem("saveMode"));

  if (saveMode) {
    setMode(saveMode.mode);
    changeLimit(Number(saveMode.modeLimit));
  } else {
    setMode("times");
    changeLimit("30");
  }
});

// onUnmounted(() => {
//   localStorage.removeItem("saveMode");
// })

</script>

<style scoped>
.typing-container {
  min-height: 90vh;
  margin: auto;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: var(--color-bg) !important;
  color: var(--text-muted);
  font-family: 'JetBrains Mono', 'Fira Code', monospace;
  padding: 0;
  position: fixed;
  width: 100%;
  z-index: 99;
}

.main-content {
  width: 100%;
  max-width: 1050px;
}

/* Three-Column Top Bar */
.top-bar {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  width: 100%;
  position: fixed;
  top: 21%;
  max-width: 1050px;
}

.bar-section.left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.bar-section.right {
  display: flex;
  justify-content: flex-end;
}

.dropdown {
  position: relative;
  display: inline-block;
}

.dropdown-trigger {
  background: transparent;
  border: none;
  color: var(--color-primary);
  font-weight: 700;
  text-transform: uppercase;
  font-size: 1rem;
  cursor: pointer;
  padding: 5px 10px;
  display: flex;
  align-items: center;
}

.custom-dropdown-menu {
  position: absolute;
  top: 100%;
  left: 0;
  background: var(--card-bg);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  list-style: none;
  padding: 5px 0;
  margin: 5px 0 0 0;
  z-index: 100;
  min-width: 120px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.custom-dropdown-menu li {
  padding: 8px 15px;
  font-size: 0.8rem;
  color: var(--text-muted);
  cursor: pointer;
  transition: all 0.2s;
}

.custom-dropdown-menu li:hover {
  background: var(--border-color);
  color: var(--color-primary);
}

.toggles {
  display: flex;
  gap: 10px;
  border-color: var(--border-color) !important;
}

.toggles button {
  font-size: 0.75rem !important;
  opacity: 0.6;
}

.toggles button.active {
  opacity: 1;
  color: var(--color-primary);
}

.mode-label {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: var(--color-primary);
  opacity: 0.8;
  font-weight: 700;
}

.mode-selector {
  display: flex;
  align-items: center !important;
  background: var(--card-bg);
  border-radius: 8px;
  padding: 2px;
  border: 1px solid var(--border-color);
  font-size: 1rem !important;
}

.mode-selector button {
  background: transparent;
  border: none;
  color: var(--text-muted);
  padding: 4px 10px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
}

.mode-selector button.limit {
  font-weight: bold;
  margin-bottom: 3px;
  font-size: 1.1rem;
  color: var(--color-primary);
}

.mode-limit {
  color: var(--color-primary);
}

/* Center Timer & Stats */
.timer-display.inactive {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--border-color);
}

.live-display {
  display: flex;
  align-items: center;
  gap: 20px;
}

.timer-active {
  font-size: 2rem;
  font-weight: 800;
  color: var(--color-primary);
}

.stat-bubble {
  background: var(--card-bg);
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.9rem;
  border: 1px solid var(--border-color);
  color: var(--color-text);
}

/* Icon Buttons */
.icon-btn {
  background: transparent;
  border: none;
  color: var(--text-muted);
  font-size: 1.2rem;
  cursor: pointer;
  transition: color 0.2s;
}

.icon-btn:hover {
  color: var(--color-primary);
}

/* Typing Area */
.typing-box-wrapper {
  position: relative;
}

.text-area {
  font-size: 2.2rem;
  line-height: 1.6;
  color: var(--color-text);
  filter: grayscale(3);
}

.char {
  position: relative;
}

.correct {
  color: var(--color-primary-light);
  filter: none;
}

.wrong {
  color: red;
  border-bottom: 2px solid var(--toastify-color-error);
}

/* Caret */
.active::before {
  content: "";
  position: absolute;
  left: -2px;
  top: 10%;
  width: 2px;
  height: 80%;
  background-color: var(--color-primary);
  animation: caret-blink 1s step-end infinite;
}

@keyframes caret-blink {
  50% {
    opacity: 0;
  }
}

.hidden-input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

/* Progress Bar */
.progress-wrapper {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 4px;
  background: var(--border-color);
}

.progress-bar {
  height: 100%;
  background: var(--color-primary);
  transition: width 1s linear;
}

.footer-controls .btn-restart {
  background: transparent;
  border: none;
  color: var(--text-muted);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.btn-restart:hover {
  color: var(--color-primary);
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}
</style>
