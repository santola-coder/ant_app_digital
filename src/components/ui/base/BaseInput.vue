<template>
    <div class="class">
        <label v-if="label" :for="id" class="form-label">{{ label }}</label>
        <input :type="type" :id="id" :value="modelValue" :placeholder="placeholder" autocomplete="off"
            :class="['form-control', { 'is-invalid': error }]" :disabled="disabled"
            @input="$emit('update:modelValue', $event.target.value)" @blur="$emit('blur')" />
        <div v-if="error" class="invalid-feedback error-message-input">{{ error }}</div>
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
})
const emit = defineEmits(["update:modelValue", "changeInput", "blur"])
</script>

<style scoped>
.form-control {
    background-color: var(--input-bg) !important;
    color: var(--text-muted) !important;
}

.form-control::placeholder {
    color: var(--text-muted) !important;
}

/* --- FIX START: Override Autofill Styles --- */
/* This targets the state when the browser auto-fills the input */
.form-control:-webkit-autofill,
.form-control:-webkit-autofill:hover,
.form-control:-webkit-autofill:focus,
.form-control:-webkit-autofill:active {
    /* 1. Use a huge inset shadow to 'paint over' the browser's yellow background */
    -webkit-box-shadow: 0 0 0 30px var(--input-bg) inset !important;

    /* 2. Force the text color to match your theme */
    -webkit-text-fill-color: var(--text-muted) !important;

    /* 3. Ensure the font family stays consistent */
    transition: background-color 5000s ease-in-out 0s;
}

/* --- FIX END --- */

.form-control.is-invalid {
    border-color: var(--bs-form-invalid-border-color);
    padding-right: calc(1.5em + .75rem);
    background-repeat: no-repeat;
    background-position: right calc(.375em + .1875rem) center;
    background-size: calc(.75em + .375rem) calc(.75em + .375rem);
}

.form-control.is-invalid:focus {
    box-shadow: none !important;
}
</style>