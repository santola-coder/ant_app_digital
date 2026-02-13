<template>
    <div class="not-found-container d-flex align-items-center justify-content-center vh-100">
        <div class="text-center px-3">
            <h1 class="display-1 fw-bold code-text">404</h1>

            <div class="typing-wrapper my-4">
                <h2 class="h4 text-main">
                    <span class="typing-text">{{ displayedText }}</span>
                    <span class="cursor">|</span>
                </h2>
            </div>

            <p class="text-muted mb-5 mx-auto" style="max-width: 450px;">
                The page you are looking for might have been removed, had its name changed, or is temporarily
                unavailable.
            </p>

            <div class="d-flex gap-3 justify-content-center">
                <router-link to="/" class="btn btn-primary-custom px-4 py-2">
                    Back to Home
                </router-link>
                <button @click="$router.go(-1)" class="btn btn-outline-custom px-4 py-2">
                    Go Back
                </button>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const fullText = "Oops! Page not found...";
const displayedText = ref("");
const typingSpeed = 100;

const typeEffect = () => {
    let i = 0;
    const timer = setInterval(() => {
        if (i < fullText.length) {
            displayedText.value += fullText.charAt(i);
            i++;
        } else {
            clearInterval(timer);
        }
    }, typingSpeed);
};

onMounted(() => {
    typeEffect();
});
</script>

<style scoped>
/* =========================================
   CONTAINER
   ========================================= */
.not-found-container {
    background-color: var(--color-bg);
    color: var(--color-text);
    overflow: hidden;
    transition: background-color 0.3s ease, color 0.3s ease;
}

/* =========================================
   TYPOGRAPHY
   ========================================= */
.code-text {
    font-family: 'Courier New', Courier, monospace;
    color: var(--color-primary);
    /* Uses main Teal/Blue */
    letter-spacing: -5px;
    /* Soft glow effect based on primary color */
    text-shadow: 0 0 30px rgba(20, 112, 128, 0.2);
}

.text-main {
    color: var(--color-text);
}

.text-muted {
    color: var(--text-muted) !important;
}

.typing-wrapper {
    min-height: 1.5em;
    font-family: "poppins", sans-serif;
}

.cursor {
    display: inline-block;
    width: 3px;
    background-color: var(--color-primary);
    margin-left: 5px;
    animation: blink 0.8s infinite;
}

/* =========================================
   BUTTONS (Mapped to Global Vars)
   ========================================= */
.btn-primary-custom {
    background-color: var(--color-primary);
    border: 1px solid var(--color-primary);
    color: #fff;
    transition: all 0.3s ease;
    font-weight: 500;
    border-radius: 10px;
}

.btn-primary-custom:hover {
    background-color: var(--color-primary-dark);
    border-color: var(--color-primary-dark);
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(20, 112, 128, 0.3);
}

.btn-outline-custom {
    background-color: transparent;
    border: 1px solid var(--border-color);
    color: var(--color-text);
    transition: all 0.3s ease;
    font-weight: 500;
    border-radius: 10px;
}

.btn-outline-custom:hover {
    background-color: var(--input-bg);
    border-color: var(--color-primary);
    color: var(--color-primary);
    transform: translateY(-2px);
}

/* =========================================
   ANIMATIONS
   ========================================= */
@keyframes blink {

    0%,
    100% {
        opacity: 1;
    }

    50% {
        opacity: 0;
    }
}
</style>