<template>
    <div class="studio-wrapper">

        <div class="mesh-background">
            <div class="mesh-blob blob-1"></div>
            <div class="mesh-blob blob-2"></div>
            <div class="mesh-blob blob-3"></div>
        </div>

        <div class="header-container">
            <header class="floating-header">
                <div class="d-flex align-items-center gap-3">
                    <div class="brand-icon-box">
                        <i class="bi bi-palette2"></i>
                    </div>
                    <div class="d-flex flex-column lh-1">
                        <div class="d-flex align-items-center gap-2">
                            <h5 class="fw-bold m-0 title-text">{{ $t('palette_studio.title') }}</h5>
                            <div class="badge-pill-gradient">{{ $t('palette_studio.version') }}</div>
                        </div>
                    </div>
                </div>

                <div class="d-flex align-items-center gap-2">
                    <button class="btn-tool" @click="randomize" :title="$t('palette_studio.shuffle')">
                        <i class="bi bi-shuffle"></i>
                        <span class="d-none d-sm-inline ms-2">{{ $t('palette_studio.shuffle') }}</span>
                    </button>

                    <div class="divider-vertical"></div>

                    <button class="btn-gradient-primary" @click="exportModalOpen = true">
                        <i class="bi bi-code-slash me-2"></i>
                        <span>{{ $t('palette_studio.export_code') }}</span>
                    </button>
                </div>
            </header>
        </div>

        <div class="container-fluid px-4 py-6 h-100 content-layer">
            <div class="row h-100 g-4">

                <div class="col-lg-3 col-xl-3">
                    <div class="panel-card h-100">
                        <h6 class="text-uppercase text-muted-custom fw-bold small mb-4 tracking-wide">{{
                            $t('palette_studio.brand_colors') }}</h6>

                        <div class="color-stack">
                            <div class="color-group mb-4" v-for="key in ['primary', 'secondary', 'accent']" :key="key">
                                <div class="d-flex justify-content-between mb-2">
                                    <span class="label-text">{{ $t(`palette_studio.${key}`) }}</span>
                                </div>

                                <div class="d-flex gap-2 align-items-center">

                                    <div class="picker-box" :style="{ backgroundColor: brandColors[key] }">
                                        <input type="color" v-model="brandColors[key]" class="color-input-trigger">
                                        <div class="picker-gloss"></div>
                                    </div>

                                    <div class="hex-input-wrapper w-100">
                                        <input type="text" v-model="brandColors[key]" class="hex-input" maxlength="9">
                                    </div>

                                </div>
                            </div>
                        </div>

                        <div class="mt-auto pt-4 border-top-custom">
                            <div class="alert custom-alert small">
                                <i class="bi bi-info-circle me-1"></i>
                                {{ $t('palette_studio.info_tip') }}
                            </div>
                        </div>
                    </div>
                </div>

                <div class="col-lg-9 col-xl-9">

                    <div class="d-flex justify-content-between align-items-baseline">
                        <ul class="nav nav-pills custom-pills mb-4" id="pills-tab" role="tablist">
                            <li class="nav-item">
                                <button class="nav-link active" id="pills-scales-tab" data-bs-toggle="pill"
                                    data-bs-target="#pills-scales" type="button">
                                    <i class="bi bi-layers-half me-2"></i>{{ $t('palette_studio.tabs.scales') }}
                                </button>
                            </li>
                            <li class="nav-item">
                                <button class="nav-link" id="pills-ui-tab" data-bs-toggle="pill"
                                    data-bs-target="#pills-ui" type="button">
                                    <i class="bi bi-window-desktop me-2"></i>{{ $t('palette_studio.tabs.preview') }}
                                </button>
                            </li>
                        </ul>
                    </div>

                    <div class="tab-content" id="pills-tabContent">

                        <div class="tab-pane fade show active" id="pills-scales">
                            <div class="d-flex flex-column gap-4">

                                <div v-for="(palette, name) in generatedPalettes" :key="name"
                                    class="panel-card scale-row-card">
                                    <div class="d-flex justify-content-between align-items-center mb-3">
                                        <h6 class="text-capitalize fw-bold m-0 d-flex align-items-center title-text">
                                            <span class="dot me-2"
                                                :style="{ backgroundColor: brandColors[name] }"></span>
                                            {{ $t(`palette_studio.${name}`) }} {{ $t('palette_studio.palette_suffix') }}
                                        </h6>
                                        <button class="btn btn-sm btn-icon-text" @click="copyPaletteJson(name)">
                                            {{ $t('palette_studio.copy_json') }}
                                        </button>
                                    </div>

                                    <div class="scale-strip">
                                        <div v-for="(hex, step) in palette" :key="step" class="scale-chip"
                                            :style="{ backgroundColor: hex, color: getContrastColor(step) }"
                                            @click="copy(hex)">
                                            <span class="step-label">{{ step }}</span>
                                            <span class="hex-label">{{ hex }}</span>
                                            <div class="copy-overlay"><i class="bi bi-clipboard"></i></div>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>

                        <div class="tab-pane fade" id="pills-ui">
                            <div class="ui-kit-wrapper">

                                <nav class="mock-nav mb-4"
                                    :style="{ backgroundColor: generatedPalettes.primary[600], color: 'white' }">
                                    <div class="fw-bold">{{ $t('palette_studio.mock.brand_logo') }}</div>
                                    <div class="mock-links">
                                        <span class="opacity-75">{{ $t('palette_studio.mock.home') }}</span>
                                        <span class="opacity-75">{{ $t('palette_studio.mock.about') }}</span>
                                        <span class="bg-white text-dark px-3 py-1 rounded-pill"
                                            :style="{ color: generatedPalettes.primary[700] + '!important' }">{{
                                                $t('palette_studio.mock.sign_in') }}</span>
                                    </div>
                                </nav>

                                <div class="row g-4">
                                    <div class="col-md-6">
                                        <div class="kit-card">
                                            <h6 class="kit-title">{{ $t('palette_studio.mock.buttons') }}</h6>
                                            <div class="d-flex gap-2 flex-wrap">
                                                <button class="btn text-white shadow-sm"
                                                    :style="{ backgroundColor: generatedPalettes.primary[600] }">{{
                                                        $t('palette_studio.primary') }}</button>
                                                <button class="btn text-white shadow-sm"
                                                    :style="{ backgroundColor: generatedPalettes.secondary[600] }">{{
                                                        $t('palette_studio.secondary') }}</button>
                                                <button class="btn text-white shadow-sm"
                                                    :style="{ backgroundColor: generatedPalettes.accent[500] }">{{
                                                        $t('palette_studio.accent') }}</button>
                                                <button class="btn border"
                                                    :style="{ color: generatedPalettes.primary[700], borderColor: generatedPalettes.primary[200], backgroundColor: 'var(--card-bg)' }">{{
                                                        $t('palette_studio.mock.outline') }}</button>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="col-md-6">
                                        <div class="kit-card">
                                            <h6 class="kit-title">{{ $t('palette_studio.mock.status_elements') }}</h6>
                                            <div class="d-flex gap-2 mb-3">
                                                <span class="badge rounded-pill"
                                                    :style="{ backgroundColor: generatedPalettes.primary[100], color: generatedPalettes.primary[800] }">{{
                                                        $t('palette_studio.mock.new_feature') }}</span>
                                                <span class="badge rounded-pill"
                                                    :style="{ backgroundColor: generatedPalettes.accent[100], color: generatedPalettes.accent[800] }">{{
                                                        $t('palette_studio.mock.beta') }}</span>
                                            </div>
                                            <div class="p-3 rounded-3 border"
                                                :style="{ backgroundColor: generatedPalettes.primary[50], borderColor: generatedPalettes.primary[200] }">
                                                <small :style="{ color: generatedPalettes.primary[800] }">
                                                    <strong>{{ $t('palette_studio.mock.note') }}</strong> {{
                                                        $t('palette_studio.mock.alert_text') }}
                                                </small>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="col-12">
                                        <div class="kit-card">
                                            <h6 class="kit-title">{{ $t('palette_studio.mock.card_component') }}</h6>
                                            <div class="row">
                                                <div class="col-md-6">
                                                    <div class="p-4 rounded-4 border shadow-sm h-100 position-relative overflow-hidden"
                                                        style="background-color: var(--card-bg);">
                                                        <div class="position-absolute top-0 start-0 w-100 h-1"
                                                            :style="{ height: '6px', backgroundColor: generatedPalettes.primary[500] }">
                                                        </div>
                                                        <h5 class="fw-bold title-text">{{
                                                            $t('palette_studio.mock.premium_plan') }}</h5>
                                                        <h2 class="fw-bold my-3"
                                                            :style="{ color: generatedPalettes.primary[600] }">$49<small
                                                                class="fs-6 text-muted">{{
                                                                    $t('palette_studio.mock.per_month') }}</small></h2>
                                                        <p class="text-muted small">{{
                                                            $t('palette_studio.mock.plan_desc') }}</p>
                                                        <button class="btn w-100 mt-2 text-white"
                                                            :style="{ backgroundColor: generatedPalettes.primary[600] }">{{
                                                                $t('palette_studio.mock.select_plan') }}</button>
                                                    </div>
                                                </div>
                                                <div class="col-md-6">
                                                    <div class="p-4 rounded-4 text-white h-100 d-flex flex-column justify-content-center align-items-center text-center"
                                                        :style="{ background: `linear-gradient(135deg, ${generatedPalettes.primary[600]}, ${generatedPalettes.primary[800]})` }">
                                                        <i class="bi bi-stars fs-1 mb-2 text-white-50"></i>
                                                        <h5 class="fw-bold">{{ $t('palette_studio.mock.pro_feature') }}
                                                        </h5>
                                                        <p class="small opacity-75">{{
                                                            $t('palette_studio.mock.pro_desc') }}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>

        <div v-if="exportModalOpen" class="modal-overlay" @click.self="exportModalOpen = false">
            <div class="modal-card animate-slide-up">
                <div class="d-flex justify-content-between align-items-center mb-4">
                    <h5 class="fw-bold m-0 title-text">{{ $t('palette_studio.export_modal.title') }}</h5>
                    <button class="btn-close-custom" @click="exportModalOpen = false">
                        <i class="bi bi-x-lg"></i>
                    </button>
                </div>

                <div class="nav nav-tabs mb-3">
                    <button class="nav-link" :class="{ active: exportTab === 'tailwind' }"
                        @click="exportTab = 'tailwind'">{{ $t('palette_studio.export_modal.tailwind') }}</button>
                    <button class="nav-link" :class="{ active: exportTab === 'css' }" @click="exportTab = 'css'">{{
                        $t('palette_studio.export_modal.css_vars') }}</button>
                </div>

                <div class="code-block">
                    <code>{{ getExportCode }}</code>
                </div>

                <div class="mt-3 text-end">
                    <button class="btn btn-primary" @click="copyCode">{{
                        $t('palette_studio.export_modal.copy_clipboard') }}</button>
                </div>
            </div>
        </div>

        <div class="toast-container position-fixed bottom-0 end-0 p-3">
            <div id="studioToast" class="toast align-items-center text-white bg-dark border-0" role="alert"
                aria-live="assertive" aria-atomic="true">
                <div class="d-flex">
                    <div class="toast-body">
                        <i class="bi bi-check-circle-fill text-success me-2"></i> {{
                            $t('palette_studio.toast.copied')
                        }}
                    </div>
                </div>
            </div>
        </div>

    </div>
</template>

<script setup>
import { reactive, computed, ref } from 'vue';
import { Toast } from 'bootstrap';
import { useI18n } from 'vue-i18n';

const { t } = useI18n();

const brandColors = reactive({
    primary: '#2563eb',
    secondary: '#475569',
    accent: '#f59e0b'
});

const exportModalOpen = ref(false);
const exportTab = ref('tailwind');

const mix = (c1, c2, weight) => {
    const hex = (c) => parseInt(c, 16);
    const pad = (c) => (c.length === 1 ? '0' + c : c);
    let r1 = hex(c1.substr(1, 2)), g1 = hex(c1.substr(3, 2)), b1 = hex(c1.substr(5, 2));
    let r2 = hex(c2.substr(1, 2)), g2 = hex(c2.substr(3, 2)), b2 = hex(c2.substr(5, 2));
    let r = Math.round(r2 + (r1 - r2) * (weight / 100));
    let g = Math.round(g2 + (g1 - g2) * (weight / 100));
    let b = Math.round(b2 + (b1 - b2) * (weight / 100));
    return '#' + pad(r.toString(16)) + pad(g.toString(16)) + pad(b.toString(16));
};

const generateScale = (hex) => ({
    50: mix(hex, '#ffffff', 5), 100: mix(hex, '#ffffff', 15),
    200: mix(hex, '#ffffff', 30), 300: mix(hex, '#ffffff', 50),
    400: mix(hex, '#ffffff', 70), 500: hex,
    600: mix(hex, '#000000', 90), 700: mix(hex, '#000000', 75),
    800: mix(hex, '#000000', 60), 900: mix(hex, '#000000', 45),
    950: mix(hex, '#000000', 30)
});

const generatedPalettes = computed(() => ({
    primary: generateScale(brandColors.primary),
    secondary: generateScale(brandColors.secondary),
    accent: generateScale(brandColors.accent)
}));

const getContrastColor = (step) => parseInt(step) > 400 ? 'white' : '#1e293b';

const randomize = () => {
    const rnd = () => '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    brandColors.primary = rnd(); brandColors.secondary = rnd(); brandColors.accent = rnd();
};

const copy = (text) => {
    navigator.clipboard.writeText(text);
    const toast = new Toast(document.getElementById('studioToast'));
    setTimeout(() => toast.show(), 100);
};

const copyPaletteJson = (name) => {
    copy(JSON.stringify(generatedPalettes.value[name], null, 2));
};

const getExportCode = computed(() => {
    if (exportTab.value === 'tailwind') {
        return `// tailwind.config.js\nmodule.exports = {\n  theme: {\n    extend: {\n      colors: ${JSON.stringify(generatedPalettes.value, null, 2)}\n    }\n  }\n}`;
    } else {
        let css = ':root {\n';
        Object.entries(generatedPalettes.value).forEach(([name, shades]) => {
            Object.entries(shades).forEach(([step, val]) => {
                css += `  --color-${name}-${step}: ${val};\n`;
            });
        });
        return css + '}';
    }
});

const copyCode = () => copy(getExportCode.value);
</script>

<style scoped>
/* =========================================
   1. GLOBAL & LAYOUT
   ========================================= */
.py-6 {
    padding-block: 80px !important;
}

.studio-wrapper {
    background-color: var(--color-bg);
    min-height: 100vh;
    color: var(--color-text);
    position: relative;
    overflow-x: hidden;
    z-index: 2;
}

/* --- FIXED SIDEBAR STYLES --- */

/* 1. Ensure the picker box stays square and doesn't shrink */
.picker-box {
    width: 48px;
    /* Fixed width */
    height: 48px;
    /* Fixed height */
    flex-shrink: 0;
    /* PREVENTS SQUISHING */
    border-radius: 10px;
    position: relative;
    overflow: hidden;
    cursor: pointer;
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.1);
    border: 2px solid white;
    outline: 1px solid var(--border-color, #e2e8f0);
}

/* 2. Ensure input wrapper takes full remaining width */
.hex-input-wrapper {
    display: flex;
    align-items: center;
    background: var(--bg-surface-2, #F1F5F9);
    border: 1px solid var(--border-color, #e2e8f0);
    border-radius: 10px;
    padding: 0 12px;
    height: 48px;
    /* Match height of picker box */
    flex-grow: 1;
    /* Fill remaining space */
    transition: border 0.2s;
}

.hex-input-wrapper:focus-within {
    border-color: var(--color-primary, #2563eb);
}

/* 3. Input Text Styling */
.hex-input {
    width: 100%;
    background: transparent;
    border: none;
    font-family: monospace;
    font-weight: 600;
    font-size: 0.9rem;
    color: var(--color-text, #0F172A);
    outline: none;
    text-transform: uppercase;
}

/* 4. Trigger Overlay */
.color-input-trigger {
    position: absolute;
    top: -10px;
    left: -10px;
    width: 200%;
    height: 200%;
    /* Make it larger than box to ensure click registers */
    opacity: 0;
    cursor: pointer;
    padding: 0;
    margin: 0;
}

/* Background Mesh Animation - Matches Theme Vars */
.mesh-background {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 0;
    pointer-events: none;
    background: transparent;
}

.mesh-blob {
    position: absolute;
    filter: blur(90px);
    opacity: 0.15;
    /* Adjusted for better blending in both modes */
    border-radius: 50%;
    animation: float 20s infinite ease-in-out;
}

/* Using global vars for blobs for consistency */
.blob-1 {
    top: -10%;
    left: -10%;
    width: 50vw;
    height: 50vw;
    background: var(--color-primary);
    animation-delay: 0s;
}

.blob-2 {
    bottom: -10%;
    right: -10%;
    width: 40vw;
    height: 40vw;
    background: #fef9c3;
    animation-delay: -5s;
}

.blob-3 {
    top: 40%;
    left: 40%;
    width: 30vw;
    height: 30vw;
    background: #f3e8ff;
    animation-delay: -10s;
}

@keyframes float {

    0%,
    100% {
        transform: translate(0, 0) scale(1);
    }

    33% {
        transform: translate(30px, -50px) scale(1.1);
    }

    66% {
        transform: translate(-20px, 20px) scale(0.9);
    }
}

.content-layer {
    position: relative;
    z-index: 1;
}

/* =========================================
   2. FLOATING HEADER (Themed)
   ========================================= */
.header-container {
    position: sticky;
    top: 24px;
    z-index: 1000;
    padding: 0 24px;
    margin-bottom: -40px;
}

.floating-header {
    background: var(--card-bg);
    /* Use pure card background to ensure matching */
    border: 1px solid var(--border-color);
    border-radius: 20px;
    padding: 12px 24px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-shadow: var(--card-shadow);
    /* Use global shadow */
    opacity: 0.95;
    /* Slight transparency */
    backdrop-filter: blur(10px);
}

.brand-icon-box {
    width: 44px;
    height: 44px;
    background: linear-gradient(135deg, var(--color-primary), #6366f1);
    color: white;
    font-size: 1.25rem;
    border-radius: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.title-text {
    font-size: 1.1rem;
    letter-spacing: -0.03em;
    color: var(--color-text);
}

.badge-pill-gradient {
    font-size: 0.65rem;
    font-weight: 800;
    text-transform: uppercase;
    color: #db2777;
    background: rgba(219, 39, 119, 0.15);
    padding: 2px 8px;
    border-radius: 20px;
    letter-spacing: 0.05em;
    border: 1px solid rgba(219, 39, 119, 0.2);
}

/* Header Buttons */
.btn-tool {
    background: transparent;
    border: 1px solid transparent;
    padding: 8px 16px;
    border-radius: 12px;
    color: var(--text-muted);
    font-weight: 600;
    transition: all 0.2s;
}

.btn-tool:hover {
    background: var(--input-bg);
    border-color: var(--border-color);
    color: var(--color-text);
    transform: translateY(-1px);
}

.btn-gradient-primary {
    background: var(--color-primary);
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 12px;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 8px;
    transition: all 0.2s;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

.btn-gradient-primary:hover {
    filter: brightness(1.1);
    transform: translateY(-1px);
}

.divider-vertical {
    width: 1px;
    height: 24px;
    background: var(--border-color);
    margin: 0 8px;
}

/* =========================================
   3. BODY STYLES (Variables Matched)
   ========================================= */
.text-muted-custom {
    color: var(--text-muted) !important;
}

/* PANEL CARDS */
.panel-card {
    background: var(--card-bg);
    border-radius: 16px;
    padding: 24px;
    border: 1px solid var(--border-color);
    box-shadow: var(--card-shadow);
}

/* BUTTONS */
.btn-outline-custom {
    color: var(--text-muted);
    border: 1px solid var(--border-color);
    background: transparent;
}

.btn-outline-custom:hover {
    background-color: var(--input-bg);
    color: var(--color-text);
    border-color: var(--color-text);
}

.btn-icon-text {
    background: var(--card-bg);
    border: 1px solid var(--border-color);
    padding: 6px 12px;
    border-radius: 8px;
    color: var(--text-muted);
    font-size: 0.8rem;
    font-weight: 600;
    transition: 0.2s;
}

.btn-icon-text:hover {
    border-color: var(--color-primary);
    color: var(--color-primary);
}

/* INPUTS */
.hex-input-wrapper {
    display: flex;
    align-items: center;
    margin-top: 8px;
    background: var(--input-bg);
    border: 1px solid var(--border-color);
    border-radius: 10px;
    padding: 0 12px;
    height: 40px;
}

.hex-input {
    width: 100%;
    background: transparent;
    border: none;
    font-family: monospace;
    color: var(--color-text);
    outline: none;
    text-transform: uppercase;
}

.hash {
    color: var(--text-muted);
}

.picker-box {
    height: 60px;
    border-radius: 12px;
    position: relative;
    overflow: hidden;
    cursor: pointer;
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.1);
}

.color-input-trigger {
    position: absolute;
    width: 200%;
    height: 200%;
    top: -50%;
    left: -50%;
    opacity: 0;
    cursor: pointer;
}

.label-flex {
    display: flex;
    justify-content: space-between;
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    color: var(--text-muted);
    margin-bottom: 8px;
}

.hex-readout {
    font-family: monospace;
    color: var(--color-text);
}

/* TABS */
.custom-pills .nav-link {
    color: var(--text-muted);
    font-weight: 600;
    border-radius: 8px;
    padding: 10px 20px;
    background: transparent;
}

.custom-pills .nav-link.active {
    background-color: var(--color-primary);
    color: white;
}

/* SCALE ROWS */
.scale-row-card {
    margin-bottom: 0;
}

.dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    display: inline-block;
}

.scale-strip {
    display: grid;
    grid-template-columns: repeat(11, 1fr);
    height: 80px;
    border-radius: 12px;
    overflow: hidden;
    background-color: var(--input-bg);
}

.scale-chip {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    position: relative;
    transition: width 0.2s;
}

.scale-chip:hover {
    z-index: 10;
    transform: scale(1.1);
    border-radius: 4px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
}

.step-label {
    font-size: 0.6rem;
    font-weight: bold;
    opacity: 0.8;
}

.hex-label {
    font-size: 0.6rem;
    font-family: monospace;
    display: none;
}

.scale-chip:hover .hex-label {
    display: block;
}

.copy-overlay {
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.3);
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    color: white;
    transition: opacity 0.1s;
}

/* UI PREVIEW */
.ui-kit-wrapper {
    background: var(--input-bg);
    border-radius: 16px;
    padding: 20px;
    border: 1px dashed var(--border-color);
}

.kit-card {
    background: var(--card-bg);
    padding: 20px;
    border-radius: 12px;
    border: 1px solid var(--border-color);
    height: 100%;
}

.kit-title {
    font-size: 0.75rem;
    text-transform: uppercase;
    color: var(--text-muted);
    font-weight: 700;
    margin-bottom: 15px;
}

.mock-nav {
    border-radius: 12px;
    padding: 15px 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.mock-links {
    display: flex;
    gap: 15px;
    font-size: 0.85rem;
    font-weight: 500;
    align-items: center;
}

/* MISC */
.border-top-custom {
    border-top: 1px solid var(--border-color);
}

.custom-alert {
    background-color: var(--input-bg);
    color: var(--text-muted);
    border: 1px solid var(--border-color);
}

/* MODAL */
.modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 1050;
    display: flex;
    align-items: center;
    justify-content: center;
    backdrop-filter: blur(2px);
}

.modal-card {
    background: var(--card-bg);
    width: 600px;
    max-width: 90%;
    border-radius: 16px;
    padding: 30px;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
    border: 1px solid var(--border-color);
}

.btn-close-custom {
    background: transparent;
    border: none;
    color: var(--text-muted);
    font-size: 1.2rem;
}

.code-block {
    background: #1e293b;
    /* Keep dark for code highlighting */
    color: #a5b4fc;
    padding: 15px;
    border-radius: 8px;
    max-height: 300px;
    overflow: auto;
    font-family: monospace;
    font-size: 0.85rem;
    white-space: pre;
}

@media (max-width: 768px) {
    .scale-strip {
        grid-template-columns: repeat(6, 1fr);
        height: auto;
    }

    .scale-chip {
        height: 50px;
    }
}

.animate-slide-up {
    animation: slideUp 0.4s ease-out forwards;
}

@keyframes slideUp {
    from {
        opacity: 0;
        transform: translateY(20px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}
</style>