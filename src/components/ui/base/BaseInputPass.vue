<template>
    <div class="mb-3">
        <label v-if="label" :for="id" class="form-label">{{ label }}</label>
        <div class="position-relative">
            <input :type="type" :id="id" :value="modelValue" :placeholder="placeholder" autocomplete="current-password"
                :class="['form-control', { 'is-invalid': error }]" :disabled="disabled"
                @input="$emit('update:modelValue', $event.target.value)" @blur="$emit('blur')" />

            <div class="eye-icon text-secondary" @click.stop.prevent="$emit('statusPass')">
                <i :class="isShowPassword ? 'bi bi-eye' : 'bi bi-eye-slash'"></i>
            </div>
        </div>

        <div v-if="error" class="invalid-feedback d-block text-start error-message-input">
            {{ error }}
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    modelValue: [String, Number],
    label: String,
    placeholder: String,
    id: String,
    type: { type: String, default: "text" },
    error: String,
    disabled: { type: Boolean, default: false },
    isShowPassword: { type: Boolean, default: false },
})
const emit = defineEmits(["update:modelValue", "changeInput", "blur", "statusPass"])
</script>

<style scoped>
.eye-icon {
    position: absolute;
    right: 12px;
    top: 50%;
    transform: translateY(-50%);
    cursor: pointer;
    z-index: 10;
    display: flex;
    align-items: center;
    justify-content: center;
}

.form-control {
    background-color: var(--input-bg) !important;
    color: var(--text-muted) !important;
}

.form-control::placeholder {
    color: var(--text-muted) !important;
}

/* --- FIX START: Override Autofill Styles --- */
.form-control:-webkit-autofill,
.form-control:-webkit-autofill:hover,
.form-control:-webkit-autofill:focus,
.form-control:-webkit-autofill:active {
    /* Paints over the yellow background with your variable color */
    -webkit-box-shadow: 0 0 0 30px var(--input-bg) inset !important;
    /* Forces the text color to match your theme */
    -webkit-text-fill-color: var(--text-muted) !important;
    transition: background-color 5000s ease-in-out 0s;
}

/* --- FIX END --- */

.form-control.is-invalid {
    padding-right: 2.5rem;
    border-color: #dc3545;
}

.form-control.is-invalid:focus {
    box-shadow: none !important;
}

.eye-icon:hover {
    color: #333 !important;
}
</style>