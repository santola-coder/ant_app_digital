<template>
    <div class="">
        <table class="table middle mb-0">
            <tbody>
                <tr v-for="row in rows" :key="row">
                    <td v-for="col in columns" :key="col">
                        <div class="skeleton skeleton-cell"></div>
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>

<script setup>
defineProps({
    rows: {
        type: Number,
        default: 5,
    },
    columns: {
        type: Number,
        default: 7,
    },
});
</script>

<style scoped>
/* 1. Define Variables */
.skeleton {
    /* Default (Light Mode) Colors */
    --sk-bg: #e5e7eb;
    /* Light Gray */
    --sk-shine: #f3f4f6;
    /* Lighter Gray */

    /* Apply variables to gradient */
    background: linear-gradient(100deg,
            var(--sk-bg) 30%,
            var(--sk-shine) 50%,
            var(--sk-bg) 70%);

    background-size: 200% 100%;
    animation: shimmer 1.2s infinite linear;
    border-radius: 6px;
}

/* 2. Dark Mode Override */
/* This checks if the HTML tag has data-theme="dark" */
:global([data-theme="dark"]) .skeleton {
    --sk-bg: #334155;
    /* Dark Slate (matches your card) */
    --sk-shine: #475569;
    /* Slightly lighter Slate */
}

.skeleton-header {
    height: 14px;
    width: 70%;
}

.skeleton-cell {
    height: 14px;
    width: 100%;
}

/* 3. Ensure Table is Transparent */
.table {
    --bs-table-bg: transparent;
    /* Fix for Bootstrap messing up bg */
}

/* Border color fix for Dark Mode */
:global([data-theme="dark"]) .table td,
:global([data-theme="dark"]) .table th {
    border-color: #2d3748;
}

@keyframes shimmer {
    to {
        background-position: -200% 0;
    }
}
</style>