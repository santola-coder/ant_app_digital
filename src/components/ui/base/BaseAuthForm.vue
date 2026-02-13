<template>
    <div class="auth-wrapper">
        <div class="blob-1"></div>
        <div class="blob-2"></div>

        <div class="container d-flex justify-content-center align-items-center min-vh-100 py-4">
            <div class="row g-0 auth-card shadow-2xl overflow-hidden w-100">

                <div
                    class="col-12 col-lg-6 glass-effect p-4 p-md-5 d-flex flex-column justify-content-center position-relative z-2">
                    <div class="mb-4 text-center text-lg-start">
                        <div class="logo-badge mb-3 d-inline-block">
                            <i class="bi bi-keyboard-fill me-2"></i>
                            <span>ANT_TYPING</span>
                        </div>
                        <h2 class="fw-black text-primary-heading mb-2">{{ title }}</h2>
                        <p class="text-muted sub-title mb-0">{{ subtitle }}</p>
                    </div>

                    <form @submit.prevent="handleSubmit" class="auth-form">
                        <div class="form-slot-wrapper">
                            <slot name="fields"></slot>
                        </div>

                        <base-button variants="primary" class="w-100 py-3 rounded-3 fw-bold mt-4 shadow-sm btn-animate"
                            :isLoading="loading" type="submit">
                            {{ buttonText }}
                        </base-button>
                    </form>

                    <div class="text-center mt-4">
                        <slot name="footer"></slot>
                    </div>
                </div>

                <div
                    class="col-lg-6 info-section p-5 text-white d-none d-lg-flex flex-column justify-content-between position-relative">
                    <div class="pattern-overlay"></div>

                    <div class="position-relative z-1 text-center mt-3">
                        <div class="typing-animation-box mb-3">
                            <span class="typewriter">{{ $t('auth_layout.typing_text') }}</span>
                        </div>
                        <h3 class="fw-bold mb-3 display-6">{{ $t('auth_layout.hero_title') }}</h3>
                        <p class="mb-0 opacity-75 fw-light fs-6">
                            {{ $t('auth_layout.hero_desc') }}
                        </p>
                    </div>

                    <div class="image-container text-center my-4 position-relative z-1">
                        <img src="https://img.freepik.com/free-vector/flat-creativity-concept-illustration_52683-64279.jpg"
                            alt="Typing Skills" class="img-fluid floating-img rounded-4">
                    </div>

                    <div class="row text-center position-relative z-1 bg-white-10 rounded-4 p-3 g-2 mb-3">
                        <div class="col-4">
                            <h5 class="fw-black mb-0">1k+</h5>
                            <small class="text-white-50 xs-text">{{ $t('auth_layout.stats.students') }}</small>
                        </div>
                        <div class="col-4 border-start border-end border-white-10">
                            <h5 class="fw-black mb-0">65+</h5>
                            <small class="text-white-50 xs-text">{{ $t('auth_layout.stats.avg_wpm') }}</small>
                        </div>
                        <div class="col-4">
                            <h5 class="fw-black mb-0">99%</h5>
                            <small class="text-white-50 xs-text">{{ $t('auth_layout.stats.accuracy') }}</small>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </div>
</template>

<script setup>
defineProps({
    title: String,
    subtitle: String,
    buttonText: String,
    loading: { type: Boolean, default: false }
});
let emit = defineEmits(['submit']);
const handleSubmit = () => {
    emit("submit")
}
</script>

<style scoped>
/* 1. Base Layout & Background */
.auth-wrapper {
    background-color: var(--color-bg);
    position: relative;
    width: 100%;
    min-height: 100vh;
    overflow-x: hidden;
}

/* FIX: Z-index ensures content sits above blobs */
.z-2 {
    z-index: 2;
}

.z-1 {
    z-index: 1;
}

.blob-1,
.blob-2 {
    position: absolute;
    width: 400px;
    height: 400px;
    background: var(--color-primary);
    filter: blur(80px);
    border-radius: 50%;
    z-index: 0;
    opacity: 0.15;
    pointer-events: none;
}

.blob-1 {
    top: -100px;
    left: -100px;
}

.blob-2 {
    bottom: -100px;
    right: -100px;
    background: var(--color-primary-light);
}

/* 2. Main Card Styling */
.auth-card {
    max-width: 1000px;
    border-radius: 28px;
    border: 1px solid var(--border-color);
    background: var(--card-bg);
    box-shadow: var(--card-shadow);
    margin: 0 auto;
}

.glass-effect {
    background: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(10px);
}

[data-theme="dark"] .glass-effect {
    background: rgba(17, 37, 42, 0.95);
}

/* 3. Typography */
.fw-black {
    font-weight: 900;
}

.text-primary-heading {
    color: var(--color-primary);
}

.sub-title {
    color: var(--text-muted);
    font-size: 0.95rem;
    line-height: 1.6;
}

.xs-text {
    font-size: 0.7rem;
    text-transform: uppercase;
    letter-spacing: 1px;
}

/* 4. Logo & Accents */
.logo-badge {
    background: rgba(20, 112, 128, 0.1);
    color: var(--color-primary);
    padding: 8px 16px;
    border-radius: 12px;
    font-weight: 800;
    font-size: 0.8rem;
    letter-spacing: 1px;
}

/* 5. Info Section */
.info-section {
    background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
}

.pattern-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: radial-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px);
    background-size: 20px 20px;
}

.bg-white-10 {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(5px);
}

.border-white-10 {
    border-color: rgba(255, 255, 255, 0.2) !important;
}

/* 6. Animations */
.floating-img {
    animation: float 6s ease-in-out infinite;
    max-height: 200px;
    object-fit: cover;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.15);
}

@keyframes float {

    0%,
    100% {
        transform: translateY(0px);
    }

    50% {
        transform: translateY(-15px);
    }
}

.typewriter {
    overflow: hidden;
    border-right: .15em solid white;
    white-space: nowrap;
    margin: 0 auto;
    letter-spacing: .15em;
    animation: typing 3.5s steps(30, end), blink-caret .5s step-end infinite;
}

@keyframes typing {
    from {
        width: 0
    }

    to {
        width: 100%
    }
}

@keyframes blink-caret {

    from,
    to {
        border-color: transparent
    }

    50% {
        border-color: white
    }
}

.btn-animate {
    transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    background-color: var(--color-primary) !important;
    border: none;
    color: white;
}

.btn-animate:hover {
    transform: translateY(-3px);
    background-color: var(--color-primary-light) !important;
}

/* FIX: Responsive Logic */
@media (max-width: 991px) {
    .auth-card {
        border-radius: 20px;
        width: 100% !important;
    }
}

@media (max-width: 768px) {
    .container {
        padding-left: 1rem;
        padding-right: 1rem;
    }

    .auth-card {
        border: none;
        box-shadow: none;
        background: transparent;
    }

    .glass-effect {
        background: var(--card-bg);
        border-radius: 24px;
        box-shadow: var(--card-shadow);
    }
}
</style>