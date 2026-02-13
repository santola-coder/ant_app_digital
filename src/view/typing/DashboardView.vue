<template>
    <div class="container p-4 min-vh-100" :style="{ backgroundColor: 'var(--color-bg)' }">

        <div class="mb-5 d-flex justify-content-between align-items-end">
            <div>
                <h2 class="fw-bold mb-1 header-title" style="color: var(--color-text)">Dashboard</h2>
                <p class="m-0" style="color: var(--text-muted)">Track your typing progress and performance</p>
            </div>
            <base-button variants="primary" class="shadow-button" @click="router.push({ name: 'typing' })">
                <i class="fas fa-plus me-2"></i> Start New Typing
            </base-button>
        </div>

        <div>
            <typing-chart-line class="modern-card-wrapper" />
        </div>
        <div>
            <typing-chart-bar class="modern-card-wrapper" />
        </div>

        <div class="card border-0 modern-card p-0" style="background-color: var(--card-bg)">
            <div class="p-4 d-flex justify-content-between align-items-center border-bottom"
                style="border-color: var(--border-color) !important">
                <h5 class="fw-bold m-0" style="color: var(--color-text)">Recent Activity</h5>

                <div class="d-flex gap-3">
                    <div class="filter-group">
                        <label class="small-label">Mode</label>
                        <select v-model="selectedMode" class="modern-select">
                            <option value="all">All Modes</option>
                            <option value="times">Time-Based</option>
                            <option value="words">Word-Based</option>
                        </select>
                    </div>

                    <div class="filter-group">
                        <label class="small-label">Sort By</label>
                        <select v-model="sortBy" class="modern-select">
                            <option value="createdAt">Newest First</option>
                            <option value="wpm">Highest WPM</option>
                        </select>
                    </div>
                </div>
            </div>

            <div class="table-responsive">
                <table class="custom-table">
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Mode</th>
                            <th>Duration</th>
                            <th>WPM</th>
                            <th>Accuracy</th>
                            <th>Consistency</th>
                            <th>Raw</th>
                        </tr>
                    </thead>

                    <tbody v-if="typingStore.isTableLoading">
                        <tr v-for="row in 5" :key="row">
                            <td v-for="col in 7" :key="col">
                                <div class="skeleton"></div>
                            </td>
                        </tr>
                    </tbody>

                    <tbody v-else>
                        <tr v-if="!typingStore.tableTypingData.length">
                            <td colspan="7" class="text-center py-5" style="color: var(--text-muted)">
                                <i class="fas fa-inbox d-block mb-2 fs-3"></i>
                                No typing data found yet.
                            </td>
                        </tr>
                        <tr v-for="data in typingStore.tableTypingData" :key="data.id" @click="seeDetial(data.id)">
                            <td class="fw-medium">{{ formatDate(data.createdAt) }}</td>
                            <td><span class="mode-tag">{{ data.mode }}</span></td>
                            <td>{{ data.duration }}s</td>
                            <td>
                                <span class="wpm-badge">{{ data.wpm }} <small>WPM</small></span>
                            </td>
                            <td>
                                <div class="d-flex align-items-center gap-2">
                                    <div class="mini-progress">
                                        <div :style="{ width: data.accuracy + '%', backgroundColor: 'var(--green)' }">
                                        </div>
                                    </div>
                                    {{ data.accuracy }}%
                                </div>
                            </td>
                            <td>{{ data.consistency }}%</td>
                            <td style="color: var(--text-muted)">{{ data.raw_wpm }}</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div class="p-4 text-center" v-if="typingStore.pagination.table.hasMore">
                <base-button variants="primary" class="w-100 py-3 outline-btn" :isLoading="typingStore.isTableLoading"
                    @click="handleLoadmoreTyping">
                    Show More Records
                </base-button>
            </div>
        </div>
    </div>
</template>

<script setup>
import { useTypingStore } from '@/stores/typing';
import { onMounted, ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import TypingChartLine from '@/components/common/typing/TypingChartLine.vue';
import TypingChartBar from '@/components/common/typing/TypingChartBar.vue';
import { formatDate } from '@/utils/dateFormat';

const typingStore = useTypingStore();
const router = useRouter();

const selectedMode = ref('all');
const sortBy = ref('createdAt');

watch([selectedMode, sortBy], async ([mode, sort]) => {
    console.log(sort);
    await typingStore.getAllTyping({
        target: "table",
        page: 1,
        perPage: 5,
        reset: true,
        mode,
        sortBy: sort
    });

});

const handleLoadmoreTyping = async () => {
    await typingStore.loadMoreTpying(selectedMode.value);
}

onMounted(async () => {
    await typingStore.getAllTyping({
        target: "table",
        page: 1,
        perPage: 5,
        reset: true
    });
});

const seeDetail = (id) => {
    router.push({ name: "typing.detail", params: { id } })
}

</script>

<style scoped>
/* Modern Layout Elements */
.header-title {
    letter-spacing: -0.5px;
    font-size: 2rem;
}

.modern-card {
    box-shadow: var(--card-shadow) !important;
    border-radius: 20px;
    overflow: hidden;
    border: 1px solid var(--border-color) !important;
}

.modern-card-wrapper {
    transition: transform 0.3s ease;
}

.modern-card-wrapper:hover {
    transform: translateY(-5px);
}

/* Custom Styled Selects */
.filter-group {
    display: flex;
    flex-direction: column;
    gap: 4px;
}

.small-label {
    font-size: 0.7rem;
    font-weight: 700;
    text-transform: uppercase;
    color: var(--text-muted);
    padding-left: 2px;
}

.modern-select {
    border: 1px solid var(--input-border);
    background-color: var(--input-bg);
    color: var(--color-text);
    border-radius: 10px;
    padding: 0.5rem 1rem;
    font-size: 0.85rem;
    font-weight: 500;
    outline: none;
    transition: all 0.2s ease;
}

.modern-select:focus {
    border-color: var(--color-primary);
    box-shadow: 0 0 0 3px rgba(20, 112, 128, 0.15);
}

/* Table Styling */
.custom-table {
    width: 100%;
    border-collapse: collapse;
}

.custom-table thead {
    background-color: var(--table-hover);
}

.custom-table th {
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    color: var(--text-muted);
    padding: 1.25rem 1.5rem;
    border-bottom: 1px solid var(--border-color);
}

.custom-table td {
    padding: 1.25rem 1.5rem;
    border-bottom: 1px solid var(--border-color);
    color: var(--color-text);
    font-size: 0.95rem;
    transition: all 0.2s ease;
}

.custom-table tbody tr:hover td {
    background-color: var(--table-hover);
}

/* Badges and Tags */
.wpm-badge {
    background-color: var(--color-primary);
    color: white;
    padding: 0.5rem 0.9rem;
    border-radius: 8px;
    font-weight: 800;
    box-shadow: 0 4px 10px rgba(20, 112, 128, 0.2);
}

.mode-tag {
    background-color: var(--border-color);
    color: var(--color-text);
    padding: 0.3rem 0.7rem;
    border-radius: 6px;
    font-size: 0.8rem;
    font-weight: 600;
    text-transform: capitalize;
}

/* Progress Micro-interaction */
.mini-progress {
    width: 40px;
    height: 6px;
    background-color: var(--border-color);
    border-radius: 10px;
    overflow: hidden;
}

.mini-progress div {
    height: 100%;
    border-radius: 10px;
}

/* Skeleton */
.skeleton {
    height: 20px;
    background: linear-gradient(90deg, var(--border-color) 25%, var(--table-hover) 50%, var(--border-color) 75%);
    background-size: 200% 100%;
    animation: loading 1.5s infinite;
    border-radius: 6px;
}

@keyframes loading {
    0% {
        background-position: 200% 0;
    }

    100% {
        background-position: -200% 0;
    }
}

/* Utility */
.shadow-button {
    box-shadow: 0 10px 20px rgba(20, 112, 128, 0.2);
    border-radius: 12px;
    padding: 0.8rem 1.5rem;
    font-weight: 600;
}

.outline-btn {
    background: transparent !important;
    border: 1px solid var(--color-primary) !important;
    color: var(--color-primary) !important;
}

.outline-btn:hover {
    background: var(--color-primary) !important;
    color: white !important;
}
</style>
