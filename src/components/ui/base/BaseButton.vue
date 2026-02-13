<template>
  <button :type="statusType" :class="['btn', 'ant-btn', `btn-${variants}`]" :disabled="isDisable || isLoading"
    @click="handleClick">
    <span v-if="isLoading" class="d-flex align-items-center justify-content-center gap-2">
      <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
      <span>Loading...</span>
    </span>

    <span v-else class="d-flex align-items-center justify-content-center gap-2">
      <slot></slot>
    </span>
  </button>
</template>

<script setup>
const props = defineProps({
  variants: { type: String, default: "primary" },
  isLoading: { type: Boolean, default: false },
  isDisable: { type: Boolean, default: false },
  statusType: { type: String, default: "button" },
});

const emit = defineEmits(["click"]);

const handleClick = (event) => {
  if (!props.isDisable && !props.isLoading) {
    emit("click", event);
  }
}
</script>

<style scoped>
/* =========================================
   BASE STYLE
   ========================================= */
.ant-btn {
  padding: 10px 24px;
  border-radius: 12px;
  font-weight: 600;
  font-size: 0.95rem;
  transition: all 0.2s ease;
  border: 1px solid transparent;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
}

.ant-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
  transform: none !important;
  box-shadow: none !important;
  background-image: none;
}

/* =========================================
   VARIANTS
   ========================================= */

/* 1. Primary Gradient (The "Graduate" Look) */
.btn-primary,
.btn-primary-custom {
  background-image: linear-gradient(to right,
      var(--color-primary) 0%,
      var(--color-primary-light) 51%,
      var(--color-primary) 100%);
  background-size: 200% auto;
  color: #fff;
  border: 1px solid transparent;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

/* Hover State */
.btn-primary:hover:not(:disabled),
.btn-primary-custom:hover:not(:disabled) {
  background-position: right center;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
  transform: translateY(-1px);
  color: #fff;
}

/* Active/Pressed State - Fix: Keeps Primary Color/Gradient */
.btn-primary:active:not(:disabled),
.btn-primary-custom:active:not(:disabled),
.btn-primary.active,
.btn-primary-custom.active {
  background-image: linear-gradient(to right,
      var(--color-primary) 0%,
      var(--color-primary-light) 51%,
      var(--color-primary) 100%) !important;
  background-position: right center !important;
  color: #fff !important;
  background-color: var(--color-primary) !important;
  /* Fallback */
  border-color: transparent !important;
  box-shadow: inset 0 3px 5px rgba(0, 0, 0, 0.125) !important;
  /* Pressed look */
  transform: scale(0.98);
}

/* 2. Secondary / Light */
.btn-secondary,
.btn-light-custom {
  background-color: var(--input-bg);
  color: var(--color-text);
  border: 1px solid var(--border-color);
}

.btn-secondary:hover:not(:disabled),
.btn-light-custom:hover:not(:disabled) {
  background-color: var(--border-color);
  border-color: var(--color-primary);
  transform: translateY(-1px);
}

.btn-secondary:active:not(:disabled),
.btn-light-custom:active:not(:disabled) {
  background-color: var(--border-color);
  transform: scale(0.98);
}

/* 3. Danger */
.btn-danger {
  background-color: var(--toastify-color-error);
  color: #fff;
  border: 1px solid var(--toastify-color-error);
}

.btn-danger:hover:not(:disabled) {
  filter: brightness(0.9);
  box-shadow: 0 4px 12px rgba(239, 68, 68, 0.25);
}

.btn-danger:active:not(:disabled) {
  background-color: var(--toastify-color-error);
  box-shadow: inset 0 3px 5px rgba(0, 0, 0, 0.2);
  transform: scale(0.98);
}

/* 4. Outline Primary */
.btn-outline-primary {
  background-color: transparent;
  border: 1px solid var(--color-primary);
  color: var(--color-primary);
}

.btn-outline-primary:hover:not(:disabled) {
  background-color: var(--color-primary);
  color: #fff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.btn-outline-primary:active:not(:disabled) {
  background-color: var(--color-primary);
  color: #fff;
  transform: scale(0.98);
}

/* 5. Outline Danger */
.btn-outline-danger {
  background-color: transparent;
  border: 1px solid var(--toastify-color-error);
  color: var(--toastify-color-error);
}

.btn-outline-danger:hover:not(:disabled) {
  background-color: var(--toastify-color-error);
  color: #fff;
}

.btn-outline-danger:active:not(:disabled) {
  background-color: var(--toastify-color-error);
  color: #fff;
  transform: scale(0.98);
}
</style>