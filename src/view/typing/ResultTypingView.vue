<template>
    <div class="result-container animate-fade-in" tabindex="0">
        <div class="d-flex justify-content-between align-items-end mb-4">
            <div>
                <h1 class="display-6 fw-black text-primary-heading mb-0">Typing Result</h1>
                <p class="mb-0">Detail your typing test</p>
            </div>
            <div class="keyboard-hint d-none d-md-block">
                <span>Press</span> <kbd>Enter</kbd> <span>for start new typing</span>
            </div>
        </div>

        <div class="row g-3 mb-4" v-if="result">
            <div class="col-6 col-md-4 col-lg-2" v-for="(val, label) in statsDisplay" :key="label">
                <div class="stat-card">
                    <label>{{ label }}</label>
                    <div class="value" :class="val.class">{{ val.value }}{{ val.unit }}</div>
                </div>
            </div>
        </div>

        <div class="row">
            <div class="col-12">
                <div class="chart-wrapper shadow-sm">
                    <div class="chart-header">
                        <h6 class="m-0 fw-bold">
                            <i class="bi bi-graph-up-arrow me-2 text-teal"></i>Your typing time line
                        </h6>
                        <span class="badge-pill">Live Performance</span>
                    </div>
                    <div class="chart-area">
                        <Line v-if="chartData" :data="chartData" :options="chartOptions" />
                        <div v-else class="empty-state">
                            <i class="bi bi-bar-chart mb-2"></i>
                            <p>Data not found</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="text-center mt-4 d-md-none">
            <button class="btn btn-teal px-5 rounded-pill" @click="handleRestart">Restart Test</button>
        </div>
    </div>
</template>

<script setup>
import { onMounted, computed, onUnmounted } from "vue";
import { useRouter } from "vue-router";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend,
    Filler
} from 'chart.js'
import { Line } from 'vue-chartjs'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend, Filler)

const router = useRouter();
const timeLine = JSON.parse(localStorage.getItem("timeLine")) || [];
const result = JSON.parse(localStorage.getItem("resultTyping"));

const statsDisplay = computed(() => ({
    "WPM": { value: result?.wpm, class: "text-teal", unit: "" },
    "Accuracy": { value: result?.accuracy, class: "text-success", unit: "%" },
    "Raw": { value: result?.raw_wpm, class: "", unit: "" },
    "Correct": { value: result?.correct_chars, class: "", unit: "" },
    "Errors": { value: result?.incorrect_chars, class: "text-danger", unit: "" },
    "Time": { value: timeLine.length, class: "", unit: "s" }
}));

const chartData = computed(() => {
    if (!timeLine.length) return null;
    const labels = timeLine.map(t => `${t.second}s`);

    return {
        labels,
        datasets: [
            {
                label: 'WPM',
                data: timeLine.map(t => Number(t.wpm)),
                borderColor: '#3796ab',
                backgroundColor: 'rgba(55, 150, 171, 0.1)',
                fill: true,
                tension: 0.4,
                yAxisID: 'y', // Left Axis
                pointRadius: 2,
                borderWidth: 3,
            },
            {
                label: 'Burst',
                data: timeLine.map(t => Number(t.burst)),
                borderColor: '#22c55e',
                backgroundColor: 'transparent',
                tension: 0.4,
                yAxisID: 'y1',
                pointRadius: 0,
                borderWidth: 2,
                borderDash: [5, 5],
            },
            {
                label: 'Errors',
                data: timeLine.map(t => Number(t.errors)),
                borderColor: '#ef4444',
                backgroundColor: 'transparent',
                tension: 0.4,
                yAxisID: 'y1',
                pointRadius: 4,
                pointStyle: 'crossRot',
                borderWidth: 0,
                showLine: false,
            }
        ]
    }
});

const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    // hover to show all data
    interaction: {
        mode: 'index',
        intersect: false,
    },
    plugins: {
        legend: {
            display: true,
            position: 'top',
            align: 'end',
            labels: { usePointStyle: true, font: { family: 'Arimo', size: 12 } }
        },
        tooltip: {
            backgroundColor: '#1e293b',
            padding: 12,
            cornerRadius: 8,
        }
    },
    scales: {
        y: {
            type: 'linear',
            display: true,
            position: 'left',
            title: { display: true, text: 'WPM', color: '#3796ab', font: { weight: 'bold' } },
            grid: { color: 'rgba(203, 213, 225, 0.2)' },
            beginAtZero: true
        },
        y1: {
            type: 'linear',
            display: true,
            position: 'right',
            title: { display: true, text: 'Errors / Burst', color: '#22c55e', font: { weight: 'bold' } },
            grid: { drawOnChartArea: false },
            beginAtZero: true,
            ticks: { stepSize: 1 }
        },
        x: { grid: { display: false } }
    }
};

function handleRestart() {
    localStorage.removeItem("timeLine");
    localStorage.removeItem("resultTyping");
    router.push("/typing");
}

function handleKey(e) {
    if (e.key === "Enter" || e.key === "Tab") {
        handleRestart();
    }
}

onMounted(() => window.addEventListener("keydown", handleKey));
onUnmounted(() => window.removeEventListener("keydown", handleKey));
</script>

<style scoped>
.result-container {
    max-width: 1100px;
    margin: 2rem auto;
    padding: 0 1.5rem;
    outline: none;
}

.fw-black {
    font-weight: 900;
}

.text-teal {
    color: #3796ab;
}

.stat-card {
    background: var(--ant-bg-card);
    padding: 1.25rem;
    border-radius: 18px;
    border: 1px solid var(--ant-bg-border);
    transition: all 0.2s ease;
}

.stat-card:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
}

.stat-card label {
    display: block;
    font-size: 0.7rem;
    font-weight: 700;
    text-transform: uppercase;
    color: #64748b;
    margin-bottom: 4px;
}

.stat-card .value {
    font-size: 1.6rem;
    font-weight: 800;
}

.chart-wrapper {
    background: var(--ant-bg-card);
    border-radius: 24px;
    border: 1px solid var(--ant-bg-border);
    padding: 1.5rem;
}

.chart-area {
    height: 350px;
    width: 100%;
}

.badge-pill {
    font-size: 0.7rem;
    padding: 4px 12px;
    background: var(--color-primary);
    color: #fff;
    border-radius: 100px;
    font-weight: 700;
}

kbd {
    background: var(--color-primary);
    padding: 2px 6px;
    border-radius: 4px;
    font-weight: bold;
}
</style>