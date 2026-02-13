<template>
    <div class="row g-4 mb-4">
        <div class="col-md-12">
            <div class="card border-0 modern-card p-4 h-100"
                style="background-color: var(--card-bg); border: 1px solid var(--border-color) !important;">
                <div class="d-flex justify-content-between align-items-center mb-4">
                    <h6 class="fw-bold m-0" style="color: var(--color-text)">
                        <i class="fas fa-chart-line me-2" style="color: var(--color-primary)"></i>Performance Analytics
                    </h6>
                    <span class="badge rounded-pill px-3 py-2"
                        style="background-color: var(--border-color); color: var(--color-text); border: 1px solid var(--input-border)">
                        Last 10 Tests
                    </span>
                </div>
                <div class="chart-container">
                    <Line v-if="chartData" :data="chartData" :options="chartOptions" />
                    <div v-else class="d-flex align-items-center justify-content-center h-100"
                        style="color: var(--text-muted)">
                        <i class="fas fa-spinner fa-spin me-2"></i> Loading performance data...
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { onMounted, computed } from 'vue';
import { useTypingStore } from '@/stores/typing';
import { formatDate } from '@/utils/dateFormat';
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

const typingStore = useTypingStore();

// Helper to get CSS variables
const getColor = (varName) => getComputedStyle(document.documentElement).getPropertyValue(varName).trim();

const chartData = computed(() => {
    if (!typingStore.lineChartData.length) return null

    const sortedData = [...typingStore.lineChartData].reverse()
    const labels = sortedData.map(t => formatDate(t.createdAt))

    return {
        labels,
        datasets: [
            {
                label: 'WPM',
                data: sortedData.map(t => Number(t.wpm)),
                borderColor: getColor('--color-primary'),
                backgroundColor: 'rgba(20, 112, 128, 0.1)', // Primary with opacity
                fill: true,
                tension: 0.4,
                pointRadius: 5,
                pointHoverRadius: 7,
                pointBackgroundColor: getColor('--color-primary'),
                pointBorderColor: getColor('--card-bg'),
                pointBorderWidth: 2,
                borderWidth: 3,
            },
            {
                label: 'Accuracy%',
                data: sortedData.map(t => Number(t.accuracy)),
                borderColor: getColor('--green'),
                backgroundColor: 'rgba(34, 197, 94, 0.05)',
                fill: true,
                tension: 0.4,
                pointRadius: 5,
                pointBackgroundColor: getColor('--green'),
                pointBorderColor: getColor('--card-bg'),
                pointBorderWidth: 2,
                borderWidth: 3,
            },
            {
                label: 'Errors',
                data: sortedData.map(t => Number(t.incorrect_chars)),
                borderColor: getColor('--toastify-color-error'),
                backgroundColor: 'transparent',
                fill: false,
                tension: 0.4,
                pointRadius: 4,
                pointBackgroundColor: getColor('--toastify-color-error'),
                borderDash: [5, 5], // Dashed line for errors
                borderWidth: 2,
            }
        ]
    }
})

const chartOptions = computed(() => ({
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
        mode: 'index',
        intersect: false,
    },
    plugins: {
        legend: {
            display: true,
            position: 'top',
            align: 'end',
            labels: {
                usePointStyle: true,
                boxWidth: 8,
                padding: 20,
                color: getColor('--text-muted'),
                font: { family: 'Arimo', size: 12, weight: '600' }
            }
        },
        tooltip: {
            padding: 12,
            backgroundColor: getColor('--color-primary-dark'),
            titleFont: { size: 14, weight: 'bold' },
            bodyFont: { size: 13 },
            cornerRadius: 12,
            displayColors: true,
            usePointStyle: true
        }
    },
    scales: {
        y: {
            grid: {
                color: getColor('--border-color'),
                drawBorder: false
            },
            ticks: {
                color: getColor('--text-muted'),
                font: { size: 11 },
                padding: 10
            }
        },
        x: {
            grid: { display: false },
            ticks: {
                color: getColor('--text-muted'),
                font: { size: 11 },
                padding: 10
            }
        }
    }
}));

onMounted(() => {
    typingStore.getAllTyping({ target: "line", page: 1, perPage: 10 });
});
</script>

<style scoped>
.modern-card {
    border-radius: 20px;
    box-shadow: var(--card-shadow) !important;
    transition: transform 0.3s ease;
}

.chart-container {
    height: 350px;
    width: 100%;
}
</style>