<template>
    <div class="cv-builder-wrapper">

        <div class="container py-4 py-md-5">

            <div class="d-flex flex-column flex-md-row justify-content-between align-items-center mb-5 gap-3">

                <div class="order-2 order-md-1" style="width: 140px;">
                    <RouterLink to="/" class="btn btn-ghost ps-0">
                        <i class="bi bi-chevron-left me-2"></i>Home
                    </RouterLink>
                </div>

                <div class="order-1 order-md-2 flex-grow-1 d-flex justify-content-center">
                    <div class="stepper-container">

                        <div class="step-node" :class="getStepClass(1)" @click="goToStep(1)">
                            <div class="circle">
                                <i v-if="cvStore.currentStep > 1" class="bi bi-check-lg"></i>
                                <span v-else>1</span>
                            </div>
                            <span class="label">Template</span>
                        </div>

                        <div class="connector" :class="{ 'filled': cvStore.currentStep > 1 }"></div>

                        <div class="step-node" :class="getStepClass(2)" @click="goToStep(2)">
                            <div class="circle">
                                <i v-if="cvStore.currentStep > 2" class="bi bi-check-lg"></i>
                                <span v-else>2</span>
                            </div>
                            <span class="label">Details</span>
                        </div>

                        <div class="connector" :class="{ 'filled': cvStore.currentStep > 2 }"></div>

                        <div class="step-node" :class="getStepClass(3)" @click="goToStep(3)">
                            <div class="circle">3</div>
                            <span class="label">Preview</span>
                        </div>

                    </div>
                </div>

                <div class="order-3 d-none d-md-block" style="width: 140px;"></div>
            </div>

            <div class="content-stage">
                <transition :name="transitionName" mode="out-in">

                    <CVTemplateList v-if="cvStore.currentStep === 1" key="step1" />

                    <CVFormStep v-else-if="cvStore.currentStep === 2" key="step2" />

                    <CVPreviewStep v-else-if="cvStore.currentStep === 3" key="step3" />

                </transition>
            </div>

        </div>
    </div>
</template>

<script setup>
import { ref, watch } from 'vue';
import { useCVStore } from '@/stores/cv';
import CVTemplateList from '@/components/cv/CVTemplateList.vue';
import CVFormStep from '@/components/cv/CVFormStep.vue';
import CVPreviewStep from '@/components/cv/CVPreviewStep.vue';

const cvStore = useCVStore();
const transitionName = ref('slide-next');

// 1. Determine State Style
const getStepClass = (step) => {
    if (cvStore.currentStep === step) return 'active';
    if (cvStore.currentStep > step) return 'completed';
    return 'pending';
};

// 2. Navigation Logic
const goToStep = (step) => {
    if (step === 3 && cvStore.selectedTemplate === '') {
        alert("Please select a template first.");
        return;
    }
    transitionName.value = step > cvStore.currentStep ? 'slide-next' : 'slide-back';
    cvStore.currentStep = step;
};

// Watch for internal changes
watch(() => cvStore.currentStep, (newVal, oldVal) => {
    transitionName.value = newVal > oldVal ? 'slide-next' : 'slide-back';
});
</script>

<style scoped>
/* =========================================
   THEME COMPATIBILITY (Dark/Light)
   ========================================= */

/* PAGE BACKGROUND */
.cv-builder-wrapper {
    min-height: 100vh;
    /* Use main.css variable for page background */
    background-color: var(--color-bg);
    font-family: 'Inter', sans-serif;
    color: var(--color-text);
    transition: background-color 0.3s ease, color 0.3s ease;
}

/* STEPPER CONTAINER */
.stepper-container {
    display: flex;
    align-items: center;
    gap: 15px;
    position: relative;
    z-index: 10;
}

/* STEP NODE */
.step-node {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    position: relative;
    z-index: 2;
    transition: all 0.3s ease;
    width: 70px;
}

/* Circle Style */
.circle {
    width: 42px;
    height: 42px;
    border-radius: 50%;
    /* Default (Pending): Dynamic backgrounds */
    background-color: var(--card-bg);
    border: 2px solid var(--border-color);
    color: var(--text-muted);
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
}

/* Label Style */
.label {
    font-size: 0.8rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    color: var(--text-muted);
    /* Adaptive Muted Text */
    transition: color 0.3s ease;
}

/* Connector Line */
.connector {
    width: 60px;
    height: 3px;
    background-color: var(--border-color);
    /* Adaptive Line Color */
    border-radius: 10px;
    margin-top: -26px;
    /* Align vertically */
    transition: background-color 0.5s ease;
}

/* --- STATES --- */

/* Hover Effect */
.step-node:hover .circle {
    border-color: var(--color-primary);
    color: var(--color-primary);
    transform: translateY(-2px);
}

/* Active (Current Step) */
.step-node.active .circle {
    border-color: var(--color-primary);
    background-color: var(--color-primary);
    color: white;
    /* Always white on primary bg */
    transform: scale(1.1);
    box-shadow: 0 0 0 5px rgba(37, 99, 235, 0.15);
    /* Soft glow */
}

.step-node.active .label {
    color: var(--color-primary);
}

/* Completed (Past Steps) */
.step-node.completed .circle {
    /* Completed state uses Primary text on Input BG */
    background-color: var(--input-bg);
    border-color: var(--color-primary);
    color: var(--color-primary);
}

.step-node.completed .label {
    color: var(--color-text);
    /* Full visibility */
}

.connector.filled {
    background-color: var(--color-primary);
}

/* BUTTONS */
.btn-ghost {
    background: transparent;
    border: none;
    font-weight: 600;
    color: var(--text-muted);
    /* Adaptive color */
    transition: all 0.2s;
}

.btn-ghost:hover {
    color: var(--color-primary) !important;
    transform: translateX(-3px);
}

/* --- ANIMATIONS (Next vs Back) --- */

.slide-next-enter-active,
.slide-next-leave-active,
.slide-back-enter-active,
.slide-back-leave-active {
    transition: all 0.4s ease-out;
}

/* Next: Enter Right, Leave Left */
.slide-next-enter-from {
    opacity: 0;
    transform: translateX(30px);
}

.slide-next-leave-to {
    opacity: 0;
    transform: translateX(-30px);
}

/* Back: Enter Left, Leave Right */
.slide-back-enter-from {
    opacity: 0;
    transform: translateX(-30px);
}

.slide-back-leave-to {
    opacity: 0;
    transform: translateX(30px);
}
</style>