<template>
    <div class="container cv-list py-5 animate-fade-in">

        <div class="text-center mb-5">
            <h2 class="fw-bold display-6 mb-2 title-text">Choose your Template</h2>
            <p class="text-muted fs-5">Select a design to start building your professional resume.</p>
        </div>

        <div class="row g-4 justify-content-center pb-5">
            <div class="col-md-6 col-lg-4 col-xl-3" v-for="(template, index) in templates" :key="index">

                <div class="template-card" :class="{ 'selected': cvStore.selectedTemplate === template.id }"
                    @click="handleSelect(template.id)">

                    <div v-if="cvStore.selectedTemplate === template.id" class="selected-badge"
                        :style="{ backgroundColor: template.color }">
                        <i class="bi bi-check-lg"></i>
                    </div>

                    <div class="preview-box">
                        <div class="scaler">
                            <component :is="template.component" :data="previewData" :accentColor="template.color" />
                        </div>

                        <div class="overlay">
                            <button class="btn rounded-pill px-4 fw-bold shadow-sm text-white"
                                :style="{ backgroundColor: template.color, border: 'none' }">
                                {{ cvStore.selectedTemplate === template.id ? 'Selected' : 'Use Template' }}
                            </button>
                        </div>
                    </div>

                    <div class="card-footer-info">
                        <div class="w-100">
                            <h6 class="fw-bold mb-0 title-text">{{ template.name }}</h6>
                            <div class="d-flex align-items-center mt-2 justify-content-between">
                                <div class="d-flex align-items-center">
                                    <span class="color-dot" :style="{ backgroundColor: template.color }"></span>
                                    <span class="tag-text ms-2">{{ template.tag }}</span>
                                </div>
                                <i v-if="cvStore.selectedTemplate === template.id" class="bi bi-check-circle-fill"
                                    :style="{ color: template.color }"></i>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { useCVStore } from '@/stores/cv';
import CVTemplate1 from './templates/CVTemplate1.vue';
import CVTemplate2 from './templates/CVTemplate2.vue';
import CVTemplate3 from './templates/CVTemplate3.vue';
import CVTemplate4 from './templates/CVTemplate4.vue';
import CVTemplate5 from './templates/CVTemplate5.vue';
import CVTemplate6 from './templates/CVTemplate6.vue';
import CVTemplate7 from './templates/CVTemplate7.vue';

const cvStore = useCVStore();

const templates = [
    { id: 'template1', component: CVTemplate1, name: 'Modern Blue', color: '#2563eb', tag: 'Professional' },
    { id: 'template2', component: CVTemplate2, name: 'Executive Gold', color: '#c0a062', tag: 'Classic' },
    { id: 'template3', component: CVTemplate3, name: 'Creative Orange', color: '#f59e0b', tag: 'Bold' },
    { id: 'template4', component: CVTemplate4, name: 'Navy Minimal', color: '#1e2a4a', tag: 'Clean' },
    { id: 'template5', component: CVTemplate5, name: 'Vibrant Salmon', color: '#e3867d', tag: 'Stylish' },
    { id: 'template6', component: CVTemplate6, name: 'Tech Purple', color: '#7c3aed', tag: 'Eye-Catching' },
    { id: 'template7', component: CVTemplate7, name: 'Professional Green', color: '#10b981', tag: 'Elegant' }
];

const previewData = {
    personal: {
        photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80',
        fullName: 'James Anderson',
        title: 'Senior Marketing Manager',
        email: 'james.a@example.com',
        phone: '+1 234 567 890',
        location: 'San Francisco, CA',
        website: 'james-portfolio.com',
        linkedin: 'linkedin.com/in/james',
        summary: 'Creative marketing professional with 7+ years of experience. Expert in digital strategy, brand development, and team leadership. Committed to driving growth through innovative campaigns.'
    },
    experience: [
        {
            title: 'Marketing Director',
            company: 'Growth Tech',
            location: 'New York',
            startDate: '2020',
            endDate: 'Present',
            description: 'Led a team of 10 marketers. Increased annual revenue by 25% through targeted social media campaigns.'
        },
        {
            title: 'Brand Specialist',
            company: 'Creative Agency',
            location: 'Austin, TX',
            startDate: '2017',
            endDate: '2020',
            description: 'Managed brand identity for 5 major clients. Coordinated product launches and PR events.'
        }
    ],
    education: [
        {
            school: 'University of California',
            degree: 'MBA in Marketing',
            startDate: '2015',
            endDate: '2017',
            description: 'Graduated with Honors. President of the Marketing Association.'
        }
    ],
    skills: [
        { name: 'SEO/SEM', level: 'Expert' },
        { name: 'Strategy', level: 'Expert' },
        { name: 'Analytics', level: 'Advanced' }
    ],
    languages: [
        { name: 'English', proficiency: 'Native' },
        { name: 'Spanish', proficiency: 'Fluent' }
    ],
    certifications: [
        { name: 'Google Analytics', issuer: 'Google', date: '2019' }
    ],
    projects: [
        { title: 'Global Rebrand', link: '', description: 'Led the visual rebranding of a Fortune 500 company.' }
    ],
    references: [
        { name: 'Sarah Connor', company: 'Tech Corp', phone: '+1 987 654 321' }
    ]
};

const handleSelect = (id) => {
    const selected = templates.find(t => t.id === id);
    if (selected) {
        cvStore.accentColor = selected.color;
    }
    cvStore.setTemplate(id);
};
</script>

<style scoped>
/* =================================
   1. COLOR VARIABLES & THEME
   Using standard CSS variables likely present in main.css
================================= */
.cv-list{
    background-color: var(--color-bg);
}
/* Text Colors that adapt to theme */
.title-text {
    color: var(--color-text, #212529);
}

.text-muted {
    color: var(--text-muted, #6c757d) !important;
}

.tag-text {
    color: var(--text-muted, #6c757d);
    font-size: 0.8rem;
    font-weight: 500;
}

/* =================================
   2. CARD STYLING
================================= */
.template-card {
    border-radius: 16px;
    overflow: hidden;
    /* Use a fallback if var(--card-bg) isn't defined */
    background-color: var(--card-bg, #ffffff);
    border: 1px solid var(--border-color, #dee2e6);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
    position: relative;
}

.template-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
    border-color: var(--color-primary, #2563eb);
}

/* Selected State Style */
.template-card.selected {
    border-color: var(--color-primary, #2563eb);
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.25);
}

.selected-badge {
    position: absolute;
    top: 12px;
    right: 12px;
    width: 32px;
    height: 32px;
    color: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 20;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
    font-size: 1.1rem;
}

/* =================================
   3. PREVIEW AREA (The Box)
================================= */
.preview-box {
    height: 380px;
    /* Background behind the paper */
    background-color: var(--input-bg, #f3f4f6);
    position: relative;
    overflow: hidden;
    display: flex;
    justify-content: center;
    padding-top: 15px;
    border-bottom: 1px solid var(--border-color, #dee2e6);
}

/* Scaling the A4 Component */
.scaler {
    width: 210mm;
    height: 297mm;
    background: white;
    /* Paper is always white */
    transform: scale(0.35);
    /* Shrink to fit */
    transform-origin: top center;
    pointer-events: none;
    /* Prevent clicks inside */
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.15);
}

/* =================================
   4. OVERLAY (Fixed for Dark/Light Mode)
================================= */
.overlay {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: opacity 0.3s ease;
    z-index: 10;
}

/* Pseudo-element logic:
   1. Creates a layer covering the box.
   2. Sets background color to the card's background (white or dark).
   3. Sets opacity to 0.85 to make it see-through (frosted).
   This avoids needing RGB variables.
*/
.overlay::before {
    content: '';
    position: absolute;
    inset: 0;
    background-color: var(--card-bg, #ffffff);
    opacity: 0.85;
    z-index: -1;
    backdrop-filter: blur(2px);
}

.template-card:hover .overlay {
    opacity: 1;
}

/* =================================
   5. FOOTER & DETAILS
================================= */
.card-footer-info {
    padding: 15px 20px;
    background-color: var(--card-bg, #ffffff);
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.color-dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    display: inline-block;
    border: 1px solid rgba(0, 0, 0, 0.1);
}

/* =================================
   6. ANIMATIONS
================================= */
.animate-fade-in {
    animation: fadeIn 0.6s ease-out forwards;
}

@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(15px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}
</style>