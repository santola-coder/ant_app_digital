<template>
    <div class="container-fluid h-100 p-0 d-flex flex-column bg-custom">

        <div class="d-lg-none bg-card border-bottom p-3 d-flex justify-content-between align-items-center">
            <span class="fw-bold title-text">Preview</span>
            <button class="btn btn-primary btn-sm" @click="downloadPDF" :disabled="isGenerating">
                <span v-if="isGenerating" class="spinner-border spinner-border-sm me-2"></span>
                {{ isGenerating ? 'Generating...' : 'Download' }}
            </button>
        </div>

        <div class="row g-0 flex-grow-1 overflow-hidden h-100">

            <div class="col-lg-9 d-flex flex-column align-items-center preview-area py-5 overflow-auto h-100">

                <div class="zoom-bar shadow-sm z-3 mb-4">
                    <i class="bi bi-dash-circle text-muted zoom-icon" @click="adjustZoom(-0.1)"></i>
                    <input type="range" class="form-range mx-3" min="0.5" max="1.5" step="0.1" v-model="zoomLevel">
                    <i class="bi bi-plus-circle text-muted zoom-icon" @click="adjustZoom(0.1)"></i>
                    <span class="ms-3 small text-muted fw-bold" style="width: 40px">{{ Math.round(zoomLevel * 100)
                        }}%</span>
                </div>

                <div class="document-wrapper shadow-lg" :style="{ transform: `scale(${zoomLevel})` }">
                    <div ref="sourceElement" class="a4-paper">
                        <component :is="templateComponent" :data="finalData" :accentColor="cvStore.accentColor" />
                    </div>
                </div>

            </div>

            <div class="col-lg-3 sidebar-panel border-start p-4 d-flex flex-column h-100 z-2">
                <h4 class="fw-bold mb-4 title-text">Export Resume</h4>

                <div class="alert alert-light border shadow-sm mb-4 d-flex align-items-start gap-2">
                    <i class="bi bi-file-earmark-check-fill text-success mt-1"></i>
                    <div class="small text-muted line-height-sm">
                        <strong>Ready to export</strong><br>
                        Download your resume in high-quality A4 PDF format.
                    </div>
                </div>

                <div class="d-grid gap-3 mb-4">
                    <button class="btn btn-primary btn-lg fw-bold shadow-lg" @click="downloadPDF"
                        :disabled="isGenerating">
                        <span v-if="isGenerating" class="spinner-border spinner-border-sm me-2"></span>
                        <span v-else class="d-flex align-items-center justify-content-center gap-2">
                            <i class="bi bi-download"></i> Download PDF
                        </span>
                    </button>
                </div>

                <hr class="border-secondary opacity-25 my-4">

                <div class="d-grid gap-2">
                    <button class="btn btn-outline-custom py-2 text-start" @click="cvStore.currentStep = 2"
                        :disabled="isGenerating">
                        <i class="bi bi-pencil-square me-2"></i> Edit Details
                    </button>
                    <button class="btn btn-outline-custom py-2 text-start" @click="cvStore.currentStep = 1"
                        :disabled="isGenerating">
                        <i class="bi bi-grid-fill me-2"></i> Change Template
                    </button>
                </div>
            </div>

        </div>
    </div>
</template>

<script setup>
import { computed, ref, nextTick } from 'vue';
import { useCVStore } from '@/stores/cv';
import html2pdf from 'html2pdf.js';

// Template Imports
import CVTemplate1 from './templates/CVTemplate1.vue';
import CVTemplate2 from './templates/CVTemplate2.vue';
import CVTemplate3 from './templates/CVTemplate3.vue';
import CVTemplate4 from './templates/CVTemplate4.vue';
import CVTemplate5 from './templates/CVTemplate5.vue';
import CVTemplate6 from './templates/CVTemplate6.vue';
import CVTemplate7 from './templates/CVTemplate7.vue';

const cvStore = useCVStore();
const zoomLevel = ref(0.85);
const isGenerating = ref(false);
const sourceElement = ref(null); // Reference to the VISIBLE DOM element

const templateComponent = computed(() => {
    const templates = {
        template1: CVTemplate1, template2: CVTemplate2, template3: CVTemplate3,
        template4: CVTemplate4, template5: CVTemplate5, template6: CVTemplate6,
        template7: CVTemplate7
    };
    return templates[cvStore.selectedTemplate] || CVTemplate1;
});

const fallbackData = {
    personal: {
        photo: null, fullName: 'Your Name', title: 'Professional Title',
        email: 'email@example.com', phone: '(123) 456-7890',
        location: 'City, Country', website: '', linkedin: '',
        summary: 'Professional summary goes here.'
    }
};

const finalData = computed(() => {
    const user = cvStore.cvData;
    return {
        personal: {
            ...fallbackData.personal,
            ...user.personal,
            fullName: user.personal.fullName || fallbackData.personal.fullName,
        },
        experience: user.experience || [],
        education: user.education || [],
        skills: user.skills || [],
        languages: user.languages || [],
        certifications: user.certifications || [],
        projects: user.projects || [],
        interests: user.interests || '',
        references: user.references || []
    };
});

const adjustZoom = (amount) => {
    let newZoom = zoomLevel.value + amount;
    if (newZoom < 0.5) newZoom = 0.5;
    if (newZoom > 1.5) newZoom = 1.5;
    zoomLevel.value = newZoom;
};

// ==========================================
//  STRATEGY: CLONE VISIBLE + FORCE STYLES
// ==========================================
const downloadPDF = async () => {
    if (!sourceElement.value) return;
    isGenerating.value = true;

    try {
        await nextTick();

        // 1. Clone the VISIBLE element (which we know has data)
        const clone = sourceElement.value.cloneNode(true);

        // 2. Create a clean container attached to BODY
        // This allows us to strip away parent app styles (dark mode, layout grids)
        const container = document.createElement('div');
        container.style.position = 'fixed';
        container.style.top = '-10000px';
        container.style.left = '0';
        container.style.zIndex = '9999';
        container.style.width = '210mm';

        // 3. FORCE CSS VARIABLES on the container
        // This ensures that any `var(--color-text)` used inside the template resolves to black.
        container.style.cssText = `
      --color-text: #212529 !important;
      --text-muted: #4b5563 !important;
      --card-bg: #ffffff !important;
      --input-bg: #ffffff !important;
      --border-color: #e5e7eb !important;
      color: #212529 !important;
      background-color: #ffffff !important;
      font-family: sans-serif; /* Fallback font */
    `;

        // 4. Clean the clone (Remove Zoom transform that might have been copied)
        clone.style.transform = 'none';
        clone.style.margin = '0';

        container.appendChild(clone);
        document.body.appendChild(container);

        // 5. Wait for images to render in the new clone (Crucial)
        const images = container.querySelectorAll('img');
        const imagePromises = Array.from(images).map(img => {
            if (img.complete) return Promise.resolve();
            return new Promise(resolve => { img.onload = resolve; img.onerror = resolve; });
        });
        await Promise.all(imagePromises);

        // Extra buffer for fonts
        await new Promise(resolve => setTimeout(resolve, 500));

        // 6. PDF Configuration
        const opt = {
            margin: 0,
            filename: `Resume_${finalData.value.personal.fullName.replace(/\s+/g, '_')}.pdf`,
            image: { type: 'jpeg', quality: 1 },
            html2canvas: {
                scale: 2,
                useCORS: true,
                logging: false,
                scrollX: 0,
                scrollY: 0,
                windowWidth: 794 // 210mm @ 96 DPI
            },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };

        // 7. Generate
        await html2pdf().set(opt).from(clone).save();

        // 8. Cleanup
        document.body.removeChild(container);

    } catch (error) {
        console.error("PDF Export Error:", error);
        alert("Export failed. Please check console.");
    } finally {
        isGenerating.value = false;
    }
};
</script>

<style scoped>
/* Theme Variables */
.bg-custom {
    background-color: var(--input-bg, #f8f9fa);
}

.bg-card {
    background-color: var(--card-bg, #ffffff);
}

.title-text {
    color: var(--color-text, #212529);
}

.sidebar-panel {
    background-color: var(--card-bg, #ffffff);
    border-color: var(--border-color, #dee2e6) !important;
}

/* Preview Area */
.preview-area {
    background-color: var(--input-bg, #e9ecef);
    background-image: radial-gradient(var(--border-color) 1px, transparent 1px);
    background-size: 20px 20px;
}

.document-wrapper {
    transform-origin: top center;
    transition: transform 0.2s ease;
    margin-bottom: 50px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
}

/* Strict A4 Paper Styling */
.a4-paper {
    width: 210mm;
    min-height: 297mm;
    background: white;
    color: #212529;
    box-sizing: border-box;
    overflow: hidden;
}

/* UI Controls */
.zoom-bar {
    background-color: var(--card-bg);
    border: 1px solid var(--border-color);
    padding: 10px 20px;
    border-radius: 50px;
    display: flex;
    align-items: center;
}

.zoom-icon {
    font-size: 1.2rem;
    cursor: pointer;
    transition: color 0.2s;
}

.zoom-icon:hover {
    color: var(--color-primary);
}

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

.line-height-sm {
    line-height: 1.4;
}
</style>