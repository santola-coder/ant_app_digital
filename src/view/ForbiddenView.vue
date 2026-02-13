<template>
    <div class="forbidden-overlay d-flex align-items-center justify-content-center vh-100">
        <div class="terminal-box shadow-lg">
            <div class="terminal-header d-flex justify-content-between px-3 py-2">
                <span class="system-label">SYSTEM_TERMINAL_V1.0</span>
                <div class="window-controls">
                    <span>_</span> <span>□</span> <span>×</span>
                </div>
            </div>

            <div class="terminal-body p-4">
                <h1 class="error-code mb-0">ERR: 403</h1>
                <hr class="divider" />

                <div class="message-container mb-4">
                    <p class="status-line">>> ACCESS_STATUS: <span class="denied-text">REJECTED</span></p>
                    <p class="typing-area">
                        > {{ displayedText }}<span class="cursor">_</span>
                    </p>
                </div>

                <div class="actions">
                    <button @click="$router.push('/')" class="btn-retro me-3">
                        [ RETURN_TO_BASE ]
                    </button>
                    <button @click="$router.go(-1)" class="btn-retro">
                        [ LOG_OUT ]
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const fullText = "Insufficient permissions. Credentials not recognized by the central server. Please contact your administrator.";
const displayedText = ref("");

const startTyping = () => {
    let i = 0;
    const interval = setInterval(() => {
        if (i < fullText.length) {
            displayedText.value += fullText.charAt(i);
            i++;
        } else {
            clearInterval(interval);
        }
    }, 40);
};

onMounted(() => {
    startTyping();
});
</script>

<style scoped>
/* =========================================
   CONTAINER
   ========================================= */
.forbidden-overlay {
    background-color: var(--color-bg);
    font-family: 'Courier New', Courier, monospace;
    transition: background-color 0.3s ease;
}

/* =========================================
   TERMINAL BOX
   ========================================= */
.terminal-box {
    width: 100%;
    max-width: 600px;
    /* Light Mode: Dark Teal background for contrast */
    background-color: #0f2e33;
    border: 2px solid var(--color-primary);
    border-radius: 4px;
    /* Slight rounding looks better */
}

/* Dark Mode Override for Terminal Box */
[data-theme="dark"] .terminal-box {
    background-color: var(--card-bg);
    /* Matches dark card bg */
    border-color: var(--color-primary-light);
}

/* =========================================
   HEADER
   ========================================= */
.terminal-header {
    background-color: var(--color-primary);
    color: #ffffff;
    font-size: 0.8rem;
    font-weight: bold;
    letter-spacing: 1px;
}

.window-controls span {
    margin-left: 10px;
    cursor: pointer;
}

/* =========================================
   BODY CONTENT
   ========================================= */
.terminal-body {
    /* Light Mode: Bright Teal Text */
    color: #4fd1c5;
}

/* Dark Mode Text Override */
[data-theme="dark"] .terminal-body {
    color: var(--color-primary-light);
}

.error-code {
    font-size: 3.5rem;
    font-weight: 900;
    color: #ef4444;
    /* Keep Red for Errors */
    text-shadow: 2px 2px 0px rgba(0, 0, 0, 0.5);
}

.divider {
    border-top: 1px solid var(--color-primary);
    opacity: 0.5;
}

.status-line {
    font-weight: bold;
}

.denied-text {
    color: #ef4444;
    text-decoration: underline;
    text-transform: uppercase;
}

.typing-area {
    min-height: 60px;
    line-height: 1.5;
}

.cursor {
    animation: blink 1s step-end infinite;
    color: var(--color-primary);
}

/* =========================================
   RETRO BUTTONS
   ========================================= */
.btn-retro {
    background: transparent;
    border: 1px solid var(--color-primary);
    color: var(--color-primary-light);
    padding: 8px 16px;
    font-family: inherit;
    font-weight: bold;
    cursor: pointer;
    transition: all 0.2s ease;
    margin-top: 10px;
}

/* Hover Effects */
.btn-retro:hover {
    background-color: var(--color-primary);
    color: #ffffff;
    box-shadow: 0 0 15px rgba(20, 112, 128, 0.4);
}

/* Light Mode specific text color adjustment for buttons inside dark terminal */
[data-theme="light"] .btn-retro {
    color: #4fd1c5;
    border-color: #4fd1c5;
}

[data-theme="light"] .btn-retro:hover {
    background-color: #4fd1c5;
    color: #0f2e33;
}

/* =========================================
   ANIMATION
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