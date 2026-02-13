<template>
    <teleport to="body">
        <div class="modal fade show d-block custom-modal-overlay" tabindex="-1" @click.self="close">
            <div class="modal-dialog modal-dialog-centered" :class="sizeClass">
                <div class="modal-content custom-modal-content">

                    <div class="modal-header custom-modal-header">
                        <h5 class="modal-title title-text">{{ title }}</h5>
                        <button type="button" class="btn-close-custom" @click="close">
                            <i class="bi bi-x-lg"></i>
                        </button>
                    </div>

                    <div class="modal-body p-4 text-content">
                        <slot name="body"></slot>
                    </div>

                    <div v-if="$slots.footer" class="modal-footer custom-modal-footer">
                        <slot name="footer"></slot>
                    </div>

                </div>
            </div>
        </div>
    </teleport>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
    title: { type: String, default: "Modal Title" },
    size: { type: String, default: "" }, // e.g., 'lg', 'sm'
});

const emit = defineEmits(["close"]);
const close = () => emit("close");

const sizeClass = computed(() => (props.size ? `modal-${props.size}` : ""));
</script>

<style scoped>
/* =========================================
   1. OVERLAY & ANIMATION
   ========================================= */
.custom-modal-overlay {
    background-color: rgba(0, 0, 0, 0.5);
    /* Dimmed background */
    backdrop-filter: blur(5px);
    /* Modern glass blur effect */
    transition: opacity 0.3s ease;
}

/* =========================================
   2. MODAL CONTENT (Theme Adaptive)
   ========================================= */
.custom-modal-content {
    background-color: var(--card-bg);
    /* Adapts to Dark/Light */
    border: 1px solid var(--border-color);
    /* Stroke */
    border-radius: 20px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
    /* Soft deep shadow */
    overflow: hidden;
    color: var(--color-text);
}

/* =========================================
   3. HEADER STYLE
   ========================================= */
.custom-modal-header {
    padding: 1.25rem 1.5rem;
    border-bottom: 1px solid var(--border-color);
    background-color: var(--card-bg);
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.title-text {
    font-weight: 700;
    font-size: 1.1rem;
    margin: 0;
    color: var(--color-text);
}

/* Custom Close Button (Circle) */
.btn-close-custom {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: var(--input-bg);
    border: 1px solid var(--border-color);
    color: var(--text-muted);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.2s ease;
    padding: 0;
}

.btn-close-custom:hover {
    background-color: var(--border-color);
    color: var(--color-text);
    transform: rotate(90deg);
    /* Playful interaction */
}

/* =========================================
   4. BODY & FOOTER
   ========================================= */
.modal-body {
    color: var(--color-text);
}

.custom-modal-footer {
    padding: 1.25rem 1.5rem;
    border-top: 1px solid var(--border-color);
    background-color: var(--card-bg);
    display: flex;
    justify-content: flex-end;
    gap: 10px;
}

/* Responsive Padding */
@media (max-width: 576px) {
    .modal-dialog {
        margin: 1rem;
    }

    .modal-header,
    .modal-body,
    .modal-footer {
        padding: 1rem !important;
    }
}
</style>