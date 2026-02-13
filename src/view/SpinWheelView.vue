<template>
  <main class="app">
    <div class="background-blobs"></div>

    <header class="header">
      <h1 class="title">
        {{ $t('lucky_wheel.title_prefix') }} <span class="accent">{{ $t('lucky_wheel.title_suffix') }}</span>
      </h1>
      <p class="subtitle">{{ $t('lucky_wheel.subtitle') }}</p>
    </header>

    <section class="layout mt-5">
      <div class="wheel-section">
        <div class="wheel-outer">
          <div class="pointer"></div>
          <div class="wheel-wrapper">
            <svg :width="wheelSize" :height="wheelSize" viewBox="0 0 420 420" class="wheel-svg">
              <g :style="{
                transform: `rotate(${rotation}deg)`,
                transition: spinning ? 'none' : 'transform 0.5s ease-out',
              }" class="wheel-group">
                <template v-for="(item, index) in items" :key="index">
                  <path :d="slicePath(index)" :fill="colors[index % colors.length]" class="wheel-slice" />
                  <text :transform="textTransform(index)" class="slice-text">
                    {{ truncate(item) }}
                  </text>
                </template>
              </g>

              <circle cx="210" cy="210" r="20" fill="white" @click="spin" style="cursor: pointer" />
              <circle cx="210" cy="210" r="8" fill="#6366f1" @click="spin" style="cursor: pointer" />
            </svg>
          </div>
        </div>

        <!-- <BaseButton class="mt-5" variants="primary" :isLoading="spinning" statusType="spin" @click="spin">
          {{ $t('lucky_wheel.spin_btn') }}
        </BaseButton> -->
      </div>

      <aside class="list-section">
        <div class="glass-card">
          <div class="card-header">
            <h3 class="card-title">{{ $t('lucky_wheel.options_title') }} ({{ items.length }})</h3>
            <button v-if="items.length > 0" @click="clearOptions" class="delete-btn">
              {{ $t('lucky_wheel.delete_all') }}
            </button>
          </div>

          <div class="input-group">
            <input v-model="newItem" :placeholder="$t('lucky_wheel.input_placeholder')" @keyup.enter="addItem" />
            <button @click="addItem" class="add-btn">+</button>
          </div>

          <div class="scroll-list">
            <transition-group name="list">
              <div v-for="(item, index) in items" :key="index" class="list-item">
                <div class="item-info">
                  <span class="dot" :style="{ background: colors[index % colors.length] }"></span>

                  <div v-if="editingIdx === index" class="edit-wrapper">
                    <input v-model="items[index]" @blur="editingIdx = null" @keyup.enter="editingIdx = null" v-focus
                      class="edit-input" />
                  </div>
                  <div v-else class="name-display" @click="editingIdx = index">
                    <span class="name">{{ item }}</span>
                  </div>
                </div>
                <button @click="deleteItem(index)" class="delete-btn">
                  🗑
                </button>
              </div>
            </transition-group>
          </div>
        </div>

        <div class="glass-card mt-5">
          <div class="card-header">
            <h3 class="card-title">{{ $t('lucky_wheel.history_title') }}</h3>
            <button v-if="history.length > 0" @click="clearHistory" class="delete-btn">
              {{ $t('lucky_wheel.clear_history') }}
            </button>
          </div>
          <div class="scroll-list">
            <div v-if="history.length === 0" class="no-history">
              {{ $t('lucky_wheel.no_history') }}
            </div>
            <transition-group name="list">
              <div v-for="(record, index) in history" :key="record.id" class="list-item history-item">
                <div class="item-info">
                  <div class="history-text">
                    <span class="name">{{ record.name }}</span>
                    <span class="time">{{ record.time }}</span>
                  </div>
                </div>
                <button @click="deleteHistory(index)" class="delete-btn">
                  🗑
                </button>
              </div>
            </transition-group>
          </div>
        </div>
      </aside>
    </section>

    <transition name="zoom">
      <div v-if="showModal" class="modal-overlay">
        <div class="modal-content">
          <div class="winner-icon">🏆</div>
          <h2 class="winner-label">{{ $t('lucky_wheel.winner_label') }}</h2>
          <h1 class="winner-name">{{ winner }}</h1>
          <div class="decision-grid">
            <button class="btn keep-btn" @click="handleDecision(false)">
              <span class="btn-icon">✔</span> {{ $t('lucky_wheel.keep_btn') }}
            </button>
            <button class="btn remove-btn" @click="handleDecision(true)">
              <span class="btn-icon">🗑</span> {{ $t('lucky_wheel.remove_btn') }}
            </button>
          </div>
          <button class="close-link" @click="showModal = false">{{ $t('lucky_wheel.cancel_btn') }}</button>
        </div>
      </div>
    </transition>
  </main>
</template>

<script setup>
import { ref, onMounted, watch } from "vue";
import BaseButton from "@/components/ui/base/BaseButton.vue";
import { useToastNotification } from "@/utils/useToastNotification";
import { useI18n } from 'vue-i18n';

const { t } = useI18n();
const { toastSuccess, toastFail } = useToastNotification();

const vFocus = { mounted: (el) => el.focus() };

// ======================
// Constants & State
// ======================
const wheelSize = 420;
const radius = 200;

const items = ref([]);
const colors = ref([
  "#6366f1",
  "#a855f7",
  "#ec4899",
  "#c10007",
  "#f97316",
  "#10b981",
]);

const newItem = ref("");

const rotation = ref(0);
const spinning = ref(false);
const showModal = ref(false);
const winner = ref("");
const winnerIdx = ref(null);

const history = ref([]);
const editingIdx = ref(null);

let confetti;

// ======================
// LocalStorage Keys
// ======================
const ITEMS_KEY = "wheel-items";
const HISTORY_KEY = "wheel-history";

// ======================
// Lifecycle
// ======================
onMounted(() => {
  const savedItems = localStorage.getItem(ITEMS_KEY);
  if (savedItems) {
    items.value = JSON.parse(savedItems);
  } else {
    items.value = ["Pizza", "Sushi", "Tacos", "Burgers", "Salad", "Pasta"];
  }

  const savedHistory = localStorage.getItem(HISTORY_KEY);
  if (savedHistory) {
    history.value = JSON.parse(savedHistory);
  }

  const script = document.createElement("script");
  script.src =
    "https://cdn.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.min.js";
  script.onload = () => {
    confetti = window.confetti;
  };
  document.head.appendChild(script);
});

// ======================
// Persist to LocalStorage
// ======================
watch(
  items,
  (val) => {
    localStorage.setItem(ITEMS_KEY, JSON.stringify(val));
  },
  { deep: true },
);

watch(
  history,
  (val) => {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(val));
  },
  { deep: true },
);

// ======================
// Animations
// ======================
const fireFireworks = () => {
  if (!confetti) return;

  const duration = 3000;
  const animationEnd = Date.now() + duration;
  const defaults = {
    startVelocity: 30,
    spread: 360,
    ticks: 60,
    zIndex: 2000,
  };

  const randomInRange = (min, max) => Math.random() * (max - min) + min;

  const interval = setInterval(() => {
    const timeLeft = animationEnd - Date.now();
    if (timeLeft <= 0) return clearInterval(interval);

    const particleCount = 50 * (timeLeft / duration);

    confetti({
      ...defaults,
      particleCount,
      origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      colors: ["#6366f1", "#ec4899"],
    });

    confetti({
      ...defaults,
      particleCount,
      origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      colors: ["#10b981", "#f97316"],
    });
  }, 250);

  confetti({
    particleCount: 200,
    spread: 100,
    origin: { y: 0.6 },
    scalar: 1.2,
    zIndex: 2001,
  });
};

// ======================
// Actions
// ======================
const addItem = () => {
  if (!newItem.value.trim()) return;
  items.value.push(newItem.value.trim());
  newItem.value = "";
  toastSuccess(t('lucky_wheel.toast_added'));
};

const deleteItem = (index) => {
  items.value.splice(index, 1);
  toastFail(t('lucky_wheel.toast_deleted'));
};

const clearOptions = () => {
  items.value = [];
  localStorage.removeItem(ITEMS_KEY);
  toastFail(t('lucky_wheel.toast_cleared_options'));
};

const deleteHistory = (index) => {
  history.value.splice(index, 1);
  toastFail(t('lucky_wheel.toast_history_removed'));
};

const clearHistory = () => {
  history.value = [];
  localStorage.removeItem(HISTORY_KEY);
  toastFail(t('lucky_wheel.toast_history_cleared'));
};

const truncate = (s) => (s.length > 10 ? s.slice(0, 8) + ".." : s);

// ======================
// Wheel Geometry
// ======================
const slicePath = (i) => {
  const n = items.value.length || 1;
  const angle = 360 / n;
  const startAngle = i * angle - 90;
  const endAngle = startAngle + angle;

  const rad = (d) => (d * Math.PI) / 180;

  const x1 = 210 + radius * Math.cos(rad(startAngle));
  const y1 = 210 + radius * Math.sin(rad(startAngle));
  const x2 = 210 + radius * Math.cos(rad(endAngle));
  const y2 = 210 + radius * Math.sin(rad(endAngle));

  return `M210,210 L${x1},${y1} A${radius},${radius} 0 0,1 ${x2},${y2} Z`;
};

const textTransform = (i) => {
  const n = items.value.length || 1;
  const angle = (360 / n) * i + 180 / n - 90;
  return `rotate(${angle}, 210, 210) translate(340, 210)`;
};

// ======================
// Spin Logic
// ======================
const spin = () => {
  if (spinning.value) return;

  if (items.value.length < 2) {
    toastFail(t('lucky_wheel.toast_min_options'));
    return;
  }

  spinning.value = true;

  const extraDegrees = 1800 + Math.random() * 360;
  const startRotation = rotation.value;
  const duration = 4000;
  const startTime = performance.now();

  const animate = (now) => {
    const elapsed = now - startTime;
    const t = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - t, 4);

    rotation.value = startRotation + ease * extraDegrees;

    if (t < 1) {
      requestAnimationFrame(animate);
    } else {
      const final = rotation.value % 360;
      const slice = 360 / items.value.length;
      const idx = Math.floor((360 - final) / slice) % items.value.length;

      winner.value = items.value[idx];
      winnerIdx.value = idx;
      spinning.value = false;
      showModal.value = true;
      fireFireworks();
    }
  };

  requestAnimationFrame(animate);
};

// ======================
// Modal Decision
// ======================
const handleDecision = (remove) => {
  history.value.unshift({
    id: Date.now(),
    name: winner.value,
    time: new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    }),
  });

  if (remove) {
    items.value.splice(winnerIdx.value, 1);
    toastFail(t('lucky_wheel.toast_removed_winner', { item: winner.value }));
  }

  showModal.value = false;
};
</script>

<style scoped>
/* =========================
   Edit Input & Name Display
   ========================= */
.edit-wrapper {
  flex: 1;
}

.edit-input {
  background: var(--input-bg);
  border: 1px solid var(--color-primary);
  color: var(--color-text);
  border-radius: 6px;
  padding: 2px 8px;
  width: 100%;
  outline: none;
  font-size: 14px;
}

.name-display {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  flex: 1;
}

/* =========================
   App Layout & Background
   ========================= */
.app {
  min-height: 100vh;
  background: var(--color-bg);
  color: var(--color-text);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 20px;
  overflow-x: hidden;
}

.background-blobs {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  background:
    radial-gradient(circle at 10% 20%,
      rgba(20, 112, 128, 0.15) 0%,
      transparent 40%),
    radial-gradient(circle at 90% 80%,
      rgba(239, 68, 68, 0.15) 0%,
      transparent 40%);
  z-index: -1;
}

/* =========================
   Header
   ========================= */
.title {
  font-size: 3.5rem;
  font-weight: 900;
  margin: 0;
  letter-spacing: -2px;
  text-align: center;
}

.accent {
  color: var(--color-primary);
  text-shadow: 0 0 30px rgba(20, 112, 128, 0.5);
}

.subtitle {
  color: var(--text-muted);
  margin-bottom: 50px;
  text-align: center;
}

/* =========================
   Layout & Sections
   ========================= */
.layout {
  display: flex;
  gap: 80px;
  align-items: flex-start;
  max-width: 1100px;
  width: 100%;
  justify-content: center;
  flex-wrap: wrap;
}

.wheel-section {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.wheel-outer {
  position: relative;
  padding: 15px;
  background: var(--card-bg);
  border-radius: 50%;
  border: 2px solid var(--border-color);
  width: fit-content;
}

.pointer {
  position: absolute;
  top: -15px;
  left: 50%;
  transform: translateX(-50%);
  width: 40px;
  height: 40px;
  background: var(--color-primary);
  clip-path: polygon(50% 100%, 0 0, 100% 0);
  z-index: 20;
  filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.3));
  border: 2px solid white;
}

.wheel-svg {
  max-width: 100%;
  height: auto;
  display: block;
}

.wheel-group {
  transform-origin: center;
}

.wheel-slice {
  stroke: rgba(0, 0, 0, 0.1);
  stroke-width: 1;
}

.slice-text {
  fill: white;
  font-weight: 700;
  font-size: 16px;
  text-anchor: end;
  dominant-baseline: middle;
}

/* =========================
   List Section
   ========================= */
.list-section {
  display: flex;
  flex-direction: column;
  width: 320px;
}

.glass-card {
  background: var(--card-bg);
  border-radius: 30px;
  border: 1px solid var(--border-color);
  padding: 30px;
  box-shadow: var(--card-shadow);
  width: 100%;
}

.glass-card:hover {
  border: 0.1px solid var(--color-primary);
  box-shadow: var(--color-primary);
}

.card-header {
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.card-title {
  color: var(--color-text);
  font-size: 1.2rem;
}

/* --- UPDATED: Input Group Styling --- */
.input-group {
  display: flex;
  flex-direction: row;
  /* Force row layout */
  align-items: stretch;
  /* Match heights */
  gap: 10px;
  margin-bottom: 20px;
  width: 100%;
}

.input-group input {
  flex: 1;
  width: 70%;
  /* Allow input to grow */
  background: var(--input-bg);
  border: 1px solid var(--input-border);
  padding: 12px;
  border-radius: 12px;
  color: var(--color-text);
}

.add-btn {
  background: var(--color-primary);
  border: none;
  min-width: 50px;
  /* Square-ish button */
  border-radius: 12px;
  font-weight: bold;
  color: whitesmoke;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  flex-shrink: 0;
  /* Prevent shrinking */
  padding: 0;
}

/* ------------------------------------ */

.scroll-list {
  max-height: 250px;
  overflow-y: auto;
}

.list-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  background: var(--card-bg);
  margin-bottom: 8px;
  border-radius: 12px;
}

.item-info {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 1;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

/* Update the Delete Icon Button */
.delete-btn {
  background: none;
  border: none;
  color: #ef4444 !important;
  cursor: pointer;
  transition: 0.2s;
}

.delete-btn:hover {
  opacity: 1;
  transform: scale(1.1);
}

.remove-btn {
  background: #c10007 !important;
  color: white;
}

.remove-btn:hover {
  background: #dc2626 !important;
}

.delete-btn[data-v-d35ddd31] {
  background: none;
  border: none;
  color: #c10007 !important;
  cursor: pointer;
  transition: 0.2s;
}

.no-history {
  text-align: center;
  opacity: 0.4;
  padding: 20px;
  font-size: 14px;
}

.history-item .history-text {
  display: flex;
  flex-direction: column;
}

.history-item .name {
  font-weight: 800;
}

.history-item .time {
  font-size: 10px;
  opacity: 0.5;
}

/* =========================
   Modal
   ========================= */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.9);
  backdrop-filter: blur(15px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  padding: 20px;
}

.modal-content {
  background: var(--card-bg);
  padding: 50px;
  border-radius: 40px;
  text-align: center;
  border: 1px solid var(--border-color);
  width: 100%;
  max-width: 450px;
}

.winner-icon {
  font-size: 5rem;
  color: var(--color-primary);
}

.winner-name {
  font-size: 3.5rem;
  margin: 10px 0 40px;
  font-weight: 900;
}

.decision-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
}

.btn {
  padding: 16px;
  border-radius: 18px;
  border: none;
  font-weight: 800;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.keep-btn {
  background: #238636;
  color: white;
}

.close-link {
  margin-top: 25px;
  background: none;
  border: none;
  color: var(--text-muted);
  cursor: pointer;
  text-decoration: underline;
}

/* =========================
   Responsive
   ========================= */
@media (max-width: 768px) {
  .title {
    font-size: 2.5rem;
  }

  .layout {
    gap: 40px;
  }

  .list-section {
    width: 100%;
    max-width: 400px;
  }

  .wheel-outer {
    padding: 10px;
  }

  .pointer {
    width: 30px;
    height: 30px;
    top: -10px;
  }

  .winner-name {
    font-size: 2.5rem;
  }

  .decision-grid {
    grid-template-columns: 1fr;
  }
}
</style>