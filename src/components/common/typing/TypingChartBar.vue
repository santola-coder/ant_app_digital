<template>
    <div class="row g-4 mb-4">
        <div class="col-12 d-flex justify-content-end">
            <div>
                <select v-model="selectedMode" class="form-select form-select-sm w-auto custom-select">
                    <option value="times">Time Mode</option>
                    <option value="words">Word Mode</option>
                </select>
            </div>
        </div>
        <div class="col-md-6">
            <div class="card border-0 shadow-sm p-4 h-100"
                style="background-color: var(--card-bg); border-radius: 16px; border: 1px solid var(--border-color) !important; transition: all 0.3s ease;">
                <div class="d-flex justify-content-between align-items-center mb-4">
                    <div class="title-card-total">
                        <h6 class="fw-bold">
                            Total Tpying
                        </h6>
                        <p class="m-0 fs-6">Mode : {{ selectedMode }}</p>
                    </div>
                </div>
                <div class="chart-container">
                    <div v-if="typingStore.isChartBarLoading" class="h-100 w-100">
                        <div class="d-flex align-items-center justify-content-center h-100 w-100"
                            style="color: var(--text-muted)">
                            Loading....
                        </div>
                    </div>
                    <div v-else class="h-100 w-100">
                        <Bar v-if="barChartData" :data="barChartData" :options="barChartOptions" />
                        <div v-else class="d-flex align-items-center justify-content-center h-100 w-100"
                            style="color: var(--text-muted)">
                            No mode data recorded yet. Typing Now
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="col-md-6">
            <div class="card border-0 shadow-sm p-4 h-100 w-100"
                style="background-color: var(--card-bg); border-radius: 16px; border: 1px solid var(--border-color) !important;">
                <div class="d-flex justify-content-between align-items-center mb-4">
                    <div class="title-card-total">
                        <h6 class="fw-bold">
                            Total WPM & RAW WPM
                        </h6>
                        <p class="m-0 fs-6">Mode : {{ selectedMode }}</p>
                    </div>
                </div>

                <div style="height: 300px; width: 100%;">
                    <div v-if="typingStore.isChartBarLoading" class="h-100 w-100">
                        <div class="d-flex align-items-center justify-content-center h-100 w-100"
                            style="color: var(--text-muted)">
                            Loading....
                        </div>
                    </div>
                    <div v-else class="h-100 w-100">
                        <Bar v-if="histogramData" :data="histogramData" :options="histogramOptions" />
                        <div v-else class="d-flex align-items-center justify-content-center h-100"
                            style="color: var(--text-muted)">
                            No WPM data recorded yet. Typing Now
                        </div>
                    </div>

                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { onMounted, computed, ref, watch } from 'vue';
import { useTypingStore } from '@/stores/typing';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip,
    Legend
} from 'chart.js'
import { Bar } from 'vue-chartjs'

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend)

const typingStore = useTypingStore();
const selectedMode = ref('times');

// Helper to get CSS variables for Chart.js
const getColor = (varName) => getComputedStyle(document.documentElement).getPropertyValue(varName).trim();

watch(selectedMode, async () => {
    await typingStore.getAllTyping({ target: "bar", perPage: 100, mode: selectedMode.value })
})

// --- Typing Mode Data ---
const modeCounts = computed(() => {
    if (!typingStore.barChartData.length) return {}
    const isWord = selectedMode.value === 'words'
    const counts = isWord
        ? { '10': 0, '25': 0, '50': 0, '100': 0, '100+': 0 }
        : { '15': 0, '30': 0, '60': 0, '120': 0, '120+': 0 }

    typingStore.barChartData.forEach(t => {
        const value = Number(t.mode_value)
        if (isWord) {
            if (value === 10) counts['10']++
            else if (value === 25) counts['25']++
            else if (value === 50) counts['50']++
            else if (value === 100) counts['100']++
            else if (value > 100) counts['100+']++
        } else {
            if (value === 15) counts['15']++
            else if (value === 30) counts['30']++
            else if (value === 60) counts['60']++
            else if (value === 120) counts['120']++
            else if (value > 120) counts['120+']++
        }
    });
    return counts
})

const barChartData = computed(() => {
    if (!typingStore.barChartData.length) return null
    const isWord = selectedMode.value === 'words'
    const labels = isWord ? ['10 w', '25 w', '50 w', '100 w', '100 w+'] : ['15s', '30s', '60s', '120s', '120s +']

    return {
        labels,
        datasets: [{
            label: 'Tests Taken',
            data: Object.values(modeCounts.value),
            backgroundColor: getColor('--color-primary'),
            borderRadius: 6,
        }]
    }
})

// --- WPM Histogram Data ---
const wpmRawHistogram = computed(() => {
    const bins = { '0-20': { wpm: 0, raw: 0 }, '20-40': { wpm: 0, raw: 0 }, '40-60': { wpm: 0, raw: 0 }, '60+': { wpm: 0, raw: 0 } };
    typingStore.barChartData.forEach(t => {
        const putInBin = (val, key) => {
            if (val <= 20) bins['0-20'][key]++;
            else if (val <= 40) bins['20-40'][key]++;
            else if (val <= 60) bins['40-60'][key]++;
            else bins['60+'][key]++;
        };
        putInBin(Number(t.wpm), 'wpm');
        putInBin(Number(t.raw_wpm), 'raw');
    });
    return bins;
});

const histogramData = computed(() => {
    if (!typingStore.barChartData.length) return null
    return {
        labels: ['0-20', '20-40', '40-60', '60+'],
        datasets: [
            {
                label: 'Net WPM',
                data: Object.values(wpmRawHistogram.value).map(b => b.wpm),
                backgroundColor: getColor('--color-primary'),
                borderRadius: 4,
            },
            {
                label: 'Raw WPM',
                data: Object.values(wpmRawHistogram.value).map(b => b.raw),
                backgroundColor: getColor('--color-primary'),
                borderRadius: 4,
            }
        ]
    }
});

// --- Chart Options (Themed) ---
const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            labels: { color: getColor('--text-muted'), font: { family: 'inherit' } }
        }
    },
    scales: {
        y: {
            beginAtZero: true,
            ticks: { color: getColor('--text-muted') },
            grid: { color: 'rgba(203, 213, 225, 0.2)', }
        },
        x: {
            // ticks: { color: getColor('--text-muted') },
            grid: { display: false }
        }
    }
};

const barChartOptions = computed(() => ({ ...commonOptions, plugins: { ...commonOptions.plugins, legend: { display: false } } }));
const histogramOptions = computed(() => commonOptions);

onMounted(async () => {
    await typingStore.getAllTyping({ target: "bar", perPage: 100, mode: selectedMode.value })
});
</script>

<style scoped>
.custom-select {
    background-color: var(--input-bg);
    border-color: var(--input-border);
    color: var(--color-text);
    border-radius: 8px;
}

.custom-select:focus {
    border-color: var(--color-primary);
    box-shadow: 0 0 0 0.25rem rgba(20, 112, 128, 0.25);
}

.chart-container {
    height: 300px;
    width: 100%;
}

.title-card-total {
    color: var(--color-text);
}
</style>