<template>
    <div class="container py-5">
        <div v-if="typingStore.isGetTypingByIDLoading" class="result-wrapper">
            <div class="row g-4 mb-4">
                <div class="col-lg-4">
                    <div class="main-stat-card skeleton"></div>
                </div>
                <div class="col-lg-8">
                    <div class="row h-100 g-4">
                        <div class="col-md-6">
                            <div class="glass-card skeleton h-100"></div>
                        </div>
                        <div class="col-md-6">
                            <div class="glass-card skeleton h-100"></div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="modern-surface p-5 mb-4 skeleton"></div>
            <div class="d-flex gap-2">
                <div class="meta-tag skeleton" style="width: 100px; height: 40px;"></div>
                <div class="meta-tag skeleton" style="width: 100px; height: 40px;"></div>
            </div>
        </div>
        <div v-else class="result-wrapper animate-fade-in">
            <div class="row g-4 mb-4">
                <div class="col-lg-4">
                    <div class="main-stat-card">
                        <div class="stat-content">
                            <span class="stat-label">Words Per Minute</span>
                            <h1 class="display-2 fw-black mb-0">{{ typingData?.wpm }}</h1>
                            <div class="raw-pill">Raw WPM: {{ typingData?.raw_wpm }}</div>
                        </div>
                        <div class="stat-icon">
                            <i class="fas fa-bolt"></i>
                        </div>
                    </div>
                </div>

                <div class="col-lg-8">
                    <div class="row h-100 g-4">
                        <div class="col-md-6">
                            <div class="glass-card h-100">
                                <div class="d-flex justify-content-between align-items-center mb-3">
                                    <span class="text-muted fw-bold small text-uppercase">Accuracy</span>
                                    <span class="text-success fw-bold">{{ typingData?.accuracy }}%</span>
                                </div>
                                <div class="progress-container">
                                    <div class="progress-glow"
                                        :style="{ width: typingData?.accuracy + '%', backgroundColor: 'var(--toastify-color-success)' }">
                                    </div>
                                </div>
                                <p class="small text-muted mt-3 mb-0">Precision in keystrokes.</p>
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="glass-card h-100">
                                <div class="d-flex justify-content-between align-items-center mb-3">
                                    <span class="text-muted fw-bold small text-uppercase">Consistency</span>
                                    <span class="text-info fw-bold">{{ typingData?.consistency }}%</span>
                                </div>
                                <div class="progress-container">
                                    <div class="progress-glow"
                                        :style="{ width: typingData?.consistency + '%', backgroundColor: 'var(--toastify-color-info)' }">
                                    </div>
                                </div>
                                <p class="small text-muted mt-3 mb-0">Stability throughout the test.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="modern-surface p-4 mb-4">
                <h6 class="section-title">Character Breakdown</h6>
                <div class="row g-4 text-center">
                    <div class="col-6 col-md-3">
                        <div class="breakdown-item">
                            <span class="val text-primary-500">{{ typingData?.correct_chars }}</span>
                            <span class="lbl">Correct</span>
                        </div>
                    </div>
                    <div class="col-6 col-md-3">
                        <div class="breakdown-item">
                            <span class="val text-danger">{{ typingData?.incorrect_chars }}</span>
                            <span class="lbl">Incorrect</span>
                        </div>
                    </div>
                    <div class="col-6 col-md-3">
                        <div class="breakdown-item">
                            <span class="val text-warning">{{ typingData?.extra_chars }}</span>
                            <span class="lbl">Extra</span>
                        </div>
                    </div>
                    <div class="col-6 col-md-3">
                        <div class="breakdown-item text-muted">
                            <span class="val">{{ typingData?.missed_chars }}</span>
                            <span class="lbl">Missed</span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="d-flex flex-wrap justify-content-between align-items-center opacity-75">
                <div class="meta-tags">
                    <span class="meta-tag"><i class="far fa-clock me-1"></i> {{ typingData?.mode }} ({{
                        typingData?.mode_value }}s)</span>
                    <span v-if="typingData?.setting?.punctuation" class="meta-tag">Punctuation</span>
                    <span v-if="typingData?.setting?.numbers" class="meta-tag">Numbers</span>
                </div>
                <div class="text-muted small">
                    Recorded on {{ formatDate(typingData?.createdAt) }}
                </div>
            </div>
        </div>
    </div>
</template>
<script setup>
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import { useTypingStore } from '@/stores/typing';
import { formatDate } from '@/utils/dateFormat';


// connection: route, store
const route = useRoute();
const typingStore = useTypingStore();

let typingData = ref(null);

//  get id from route
const id = route.params.id;
onMounted(async () => {
    await typingStore.getTypingByID(id);
    typingData.value = typingStore.aTypingData;
})
</script>

<style scoped>

/* 1. Main Stat Card (The Primary Hero) */
.main-stat-card {
    /* Using your primary color variables for a consistent brand feel */
    background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
    border-radius: 24px;
    padding: 2.5rem;
    color: white;
    position: relative;
    overflow: hidden;
    box-shadow: 0 20px 40px -10px rgba(20, 112, 128, 0.3);
    /* Tinted shadow */
}

.stat-label {
    font-size: 0.9rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 1px;
    opacity: 0.9;
}

.stat-icon {
    position: absolute;
    right: -10px;
    bottom: -10px;
    font-size: 8rem;
    opacity: 0.12;
    transform: rotate(-15deg);
}

.fw-black {
    font-weight: 900;
}

.raw-pill {
    display: inline-block;
    background: rgba(255, 255, 255, 0.15);
    backdrop-filter: blur(4px);
    padding: 6px 16px;
    border-radius: 50px;
    font-size: 0.85rem;
    margin-top: 10px;
    border: 1px solid rgba(255, 255, 255, 0.1);
}

.text-muted {
    color: var(--text-muted) !important;
}

/* 2. Cards & Surfaces */
.glass-card {
    background-color: var(--card-bg);
    border: 1px solid var(--border-color);
    border-radius: 24px;
    padding: 1.75rem;
    transition: all 0.3s ease;
    box-shadow: var(--card-shadow);
}

.glass-card:hover {
    transform: translateY(-5px);
}

.modern-surface {
    background-color: var(--card-bg);
    border-radius: 24px;
    border: 1px solid var(--border-color);
    box-shadow: var(--card-shadow);
}

.section-title {
    text-transform: uppercase;
    letter-spacing: 1.5px;
    font-size: 0.7rem;
    color: var(--text-muted);
    margin-bottom: 2rem;
    font-weight: 700;
}

/* 3. Progress Bars */
.progress-container {
    width: 100%;
    height: 10px;
    background: var(--border-color);
    border-radius: 20px;
    overflow: hidden;
}

.progress-glow {
    height: 100%;
    border-radius: 20px;
    transition: width 1s ease-out;
}

/* 4. Breakdown Items */
.breakdown-item .val {
    display: block;
    font-size: 2rem;
    font-weight: 800;
    line-height: 1.2;
}

.breakdown-item .lbl {
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--text-muted);
    text-transform: uppercase;
}

/* Using your specific colors for breakdown */
.text-primary-500 {
    color: var(--color-primary) !important;
}

.text-danger {
    color: var(--toastify-color-error) !important;
}

.text-warning {
    color: var(--toastify-color-warning) !important;
}

/* 5. Meta Tags */
.meta-tag {
    background: var(--border-color);
    color: var(--color-text);
    padding: 8px 18px;
    border-radius: 12px;
    font-size: 0.85rem;
    margin-right: 10px;
    font-weight: 600;
    border: 1px solid transparent;
}

/* Skeleton Base */
.skeleton {
    position: relative;
    overflow: hidden;
    background-color: var(--border-color) !important;
    border-color: transparent !important;
    color: transparent !important;
    pointer-events: none;
}

/* The Shimmer Effect */
.skeleton::after {
    content: "";
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    transform: translateX(-100%);
    background: linear-gradient(90deg,
            rgba(255, 255, 255, 0) 0,
            rgba(255, 255, 255, 0.05) 20%,
            rgba(255, 255, 255, 0.1) 60%,
            rgba(255, 255, 255, 0));
    animation: shimmer 2s infinite;
}

/* Adjust shimmer for light mode */
[data-theme="light"] .skeleton::after {
    background: linear-gradient(90deg,
            rgba(255, 255, 255, 0) 0,
            rgba(0, 0, 0, 0.02) 20%,
            rgba(0, 0, 0, 0.05) 60%,
            rgba(255, 255, 255, 0));
}

@keyframes shimmer {
    100% {
        transform: translateX(100%);
    }
}

/* Ensure skeleton height matches the hero card */
.main-stat-card.skeleton {
    min-height: 220px;
}

/* Animations */
.animate-fade-in {
    animation: slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes slideUp {
    from {
        opacity: 0;
        transform: translateY(20px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* Dark Mode specific tweaks */
[data-theme="dark"] .glass-card,
[data-theme="dark"] .modern-surface {
    background-color: var(--card-bg);
    /* Uses #11252a from your vars */
    border-color: rgba(255, 255, 255, 0.05);
}
</style>