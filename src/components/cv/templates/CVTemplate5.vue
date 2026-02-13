<template>
    <div class="a4-page template-4">

        <aside class="sidebar" :style="{ backgroundColor: accentColor || '#1e2a4a' }">

            <div class="photo-container">
                <div class="photo-frame">
                    <img :src="data.personal.photo || defaultAvatar" alt="Profile" />
                </div>
            </div>

            <div class="sidebar-content">

                <div class="sb-section">
                    <h3 class="sb-title">Contact Me</h3>
                    <div class="sb-divider"></div>
                    <ul class="contact-list">
                        <li v-if="data.personal.phone">
                            <i class="bi bi-telephone-fill"></i> {{ data.personal.phone }}
                        </li>
                        <li v-if="data.personal.email">
                            <i class="bi bi-envelope-fill"></i> <span class="break-word">{{ data.personal.email
                                }}</span>
                        </li>
                        <li v-if="data.personal.website">
                            <i class="bi bi-globe"></i> <span class="break-word">{{ data.personal.website }}</span>
                        </li>
                        <li v-if="data.personal.location">
                            <i class="bi bi-geo-alt-fill"></i> {{ data.personal.location }}
                        </li>
                    </ul>
                </div>

                <div class="sb-section" v-if="data.personal.summary">
                    <h3 class="sb-title">About Me</h3>
                    <div class="sb-divider"></div>
                    <p class="sb-text">
                        {{ data.personal.summary }}
                    </p>
                </div>

                <div class="sb-section mt-auto" v-if="data.references && data.references.length">
                    <h3 class="sb-title">Reference</h3>
                    <div class="sb-divider"></div>
                    <div v-for="(ref, i) in data.references" :key="i" class="ref-item">
                        <div class="fw-bold">{{ ref.name }}</div>
                        <div class="small opacity-75">{{ ref.company }}</div>
                        <div class="small opacity-75">{{ ref.phone }}</div>
                        <div class="small opacity-75">{{ ref.email }}</div>
                    </div>
                </div>

            </div>

            <div class="sidebar-arrow"></div>
        </aside>

        <main class="main-content">

            <header class="header">
                <h1 class="name">{{ data.personal.fullName }}</h1>
                <div class="title-row">
                    <span class="role">{{ data.personal.title }}</span>
                    <div class="title-line" :style="{ backgroundColor: accentColor || '#1e2a4a' }"></div>
                </div>
            </header>

            <section class="main-section" v-if="data.experience.length">
                <div class="section-head">
                    <h3>Work Experience</h3>
                    <div class="head-line" :style="{ backgroundColor: accentColor || '#1e2a4a' }"></div>
                </div>

                <div v-for="(job, i) in data.experience" :key="i" class="job-item">
                    <div class="job-header">
                        <div class="job-title">{{ job.title }}</div>
                        <div class="job-date">{{ job.startDate }} - {{ job.endDate }}</div>
                    </div>
                    <div class="job-company">{{ job.company }} <span v-if="job.location">| {{ job.location }}</span>
                    </div>
                    <p class="job-desc">{{ job.description }}</p>
                </div>
            </section>

            <section class="main-section" v-if="data.education.length">
                <div class="section-head">
                    <h3>Education</h3>
                    <div class="head-line" :style="{ backgroundColor: accentColor || '#1e2a4a' }"></div>
                </div>

                <div v-for="(edu, i) in data.education" :key="i" class="edu-item">
                    <div class="job-header">
                        <div class="job-title">{{ edu.school }}</div>
                        <div class="job-date">{{ edu.startDate }} - {{ edu.endDate }}</div>
                    </div>
                    <div class="job-company">{{ edu.degree }}</div>
                    <p class="job-desc" v-if="edu.description">{{ edu.description }}</p>
                </div>
            </section>

            <section class="main-section" v-if="data.skills.length">
                <div class="section-head">
                    <h3>Skills</h3>
                    <div class="head-line" :style="{ backgroundColor: accentColor || '#1e2a4a' }"></div>
                </div>

                <div class="skills-grid">
                    <div v-for="(skill, i) in data.skills" :key="i" class="skill-row">
                        <div class="skill-name">{{ skill.name }}</div>
                        <div class="skill-bar-bg">
                            <div class="skill-bar-fill"
                                :style="{ width: getSkillWidth(skill.level), backgroundColor: accentColor || '#1e2a4a' }">
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </main>
    </div>
</template>

<script setup>
import defaultAvatar from '@/assets/images/default-avatar.png';
defineProps(['data', 'accentColor']);

const getSkillWidth = (level) => {
    if (['Expert', 'Native'].includes(level)) return '100%';
    if (['Advanced', 'Fluent'].includes(level)) return '80%';
    if (['Intermediate', 'Conversational'].includes(level)) return '60%';
    return '40%';
};
</script>

<style scoped>
/* FONT: Roboto or Lato is suitable for this clean look */
.template-4 {
    width: 210mm;
    min-height: 297mm;
    background: white;
    display: grid;
    grid-template-columns: 32% 68%;
    font-family: 'Lato', sans-serif;
    color: #333;
}

/* SIDEBAR */
.sidebar {
    background-color: #1e2a4a;
    /* Default Dark Blue */
    color: white;
    padding: 40px 25px;
    display: flex;
    flex-direction: column;
    position: relative;
}

/* Square Photo Frame */
.photo-container {
    display: flex;
    justify-content: center;
    margin-bottom: 40px;
}

.photo-frame {
    width: 160px;
    height: 160px;
    background: white;
    padding: 5px;
    /* Creates the white border */
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
}

.photo-frame img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
}

/* Sidebar Content */
.sidebar-content {
    flex-grow: 1;
}

.sb-section {
    margin-bottom: 40px;
}

.sb-title {
    font-size: 1.1rem;
    font-weight: 700;
    text-transform: capitalize;
    margin-bottom: 5px;
    letter-spacing: 0.5px;
}

/* The horizontal line in sidebar */
.sb-divider {
    height: 2px;
    width: 50px;
    background-color: white;
    margin-bottom: 20px;
}

.sb-text {
    font-size: 0.9rem;
    line-height: 1.6;
    opacity: 0.9;
}

.contact-list {
    list-style: none;
    padding: 0;
    font-size: 0.9rem;
}

.contact-list li {
    margin-bottom: 15px;
    display: flex;
    align-items: center;
    gap: 10px;
    opacity: 0.9;
}

.contact-list i {
    font-size: 1rem;
}

.break-word {
    word-break: break-all;
}

.ref-item {
    margin-bottom: 15px;
    font-size: 0.9rem;
}

/* MAIN CONTENT */
.main-content {
    padding: 50px 40px;
    background-color: #fcfcfc;
    /* Very light grey for contrast */
}

/* Header */
.header {
    margin-bottom: 50px;
}

.name {
    font-size: 3rem;
    font-weight: 800;
    line-height: 1.1;
    color: #222;
    margin-bottom: 5px;
}

.title-row {
    display: flex;
    align-items: center;
    gap: 15px;
}

.role {
    font-size: 1.2rem;
    font-weight: 400;
    color: #555;
    text-transform: uppercase;
    letter-spacing: 2px;
}

.title-line {
    flex-grow: 1;
    height: 4px;
    background-color: #1e2a4a;
}

/* Section Styling */
.main-section {
    margin-bottom: 40px;
}

.section-head {
    display: flex;
    align-items: center;
    gap: 15px;
    margin-bottom: 25px;
}

.section-head h3 {
    font-size: 1.3rem;
    font-weight: 700;
    color: #2b3a55;
    margin: 0;
    white-space: nowrap;
}

.head-line {
    flex-grow: 1;
    height: 2px;
    opacity: 0.8;
}

/* Job & Edu Items */
.job-item,
.edu-item {
    margin-bottom: 25px;
}

.job-header {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-bottom: 4px;
}

.job-title {
    font-size: 1.1rem;
    font-weight: 700;
    color: #000;
}

.job-date {
    font-weight: 700;
    color: #222;
    font-size: 0.95rem;
}

.job-company {
    font-size: 0.95rem;
    font-style: italic;
    color: #555;
    margin-bottom: 8px;
}

.job-desc {
    font-size: 0.95rem;
    line-height: 1.6;
    color: #444;
    white-space: pre-line;
}

/* Skills Grid */
.skills-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    column-gap: 40px;
    row-gap: 15px;
}

.skill-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.skill-name {
    font-weight: 600;
    font-size: 0.95rem;
    width: 35%;
}

.skill-bar-bg {
    width: 65%;
    height: 8px;
    background-color: #ddd;
    border-radius: 2px;
    overflow: hidden;
}

.skill-bar-fill {
    height: 100%;
    border-radius: 2px;
}

/* Print Optimization */
@media print {
    .template-4 {
        width: 210mm;
        height: 297mm;
        print-color-adjust: exact;
        -webkit-print-color-adjust: exact;
    }
}
</style>