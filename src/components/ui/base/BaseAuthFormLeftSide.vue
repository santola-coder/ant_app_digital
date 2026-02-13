<template>
    <div class="base-auth-form h-100 d-flex flex-column justify-content-center">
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
                :isLoading="loading" statusType="submit">
                {{ buttonText }}
            </base-button>
        </form>

        <div class="text-center mt-4">
            <slot name="footer"></slot>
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

.logo-badge {
    background: rgba(20, 112, 128, 0.1);
    color: var(--color-primary);
    padding: 8px 16px;
    border-radius: 12px;
    font-weight: 800;
    font-size: 0.8rem;
    letter-spacing: 1px;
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
</style>