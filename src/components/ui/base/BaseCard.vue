<template>
    <div class="card p-2">
        <div class="card-body text-center pt-4">
            <div v-if="$slots.header" class="mb-4">
                <slot name="header"></slot>
            </div>

            <h3 v-if="title" class="h5 fw-medium mb-2 card-title">
                {{ title }}
            </h3>

            <p v-if="description" class="text-primary-400 small mb-3">
                {{ description }}
            </p>

            <slot></slot>
        </div>
    </div>
</template>

<script setup>
defineProps({
    title: {
        type: String,
        default: ''
    },
    description: {
        type: String,
        default: ''
    }
});
</script>