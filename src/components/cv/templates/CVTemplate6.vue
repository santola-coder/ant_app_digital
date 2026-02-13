<template>
    <div class="a4-page template-5">

        <aside class="left-col">

            <div class="header-section">
                <h1 class="name">{{ data.personal.fullName }}</h1>
                <p class="role" :style="{ color: accentColor }">{{ data.personal.title }}</p>

                <div class="photo-wrapper">
                    <div class="photo-stripe" :style="{ backgroundColor: accentColor }"></div>
                    <div class="photo-frame">
                        <img :src="data.personal.photo || defaultAvatar" alt="Profile" />
                    </div>
                </div>
            </div>

            <div class="mb-5">
                <div class="ribbon-header" :style="{ backgroundColor: accentColor }">
                    <i class="bi bi-person-lines-fill me-2"></i> CONTACTS
                </div>
                <ul class="info-list">
                    <li v-if="data.personal.location">
                        <i class="bi bi-geo-alt-fill icon" :style="{ color: accentColor }"></i> {{
                            data.personal.location }}
                    </li>
                    <li v-if="data.personal.phone">
                        <i class="bi bi-telephone-fill icon" :style="{ color: accentColor }"></i> {{ data.personal.phone
                        }}
                    </li>
                    <li v-if="data.personal.email">
                        <i class="bi bi-envelope-fill icon" :style="{ color: accentColor }"></i> <span
                            class="break-word">{{ data.personal.email }}</span>
                    </li>
                    <li v-if="data.personal.website">
                        <i class="bi bi-globe icon" :style="{ color: accentColor }"></i> <span class="break-word">{{
                            data.personal.website }}</span>
                    </li>
                    <li v-if="data.personal.linkedin">
                        <i class="bi bi-linkedin icon" :style="{ color: accentColor }"></i> <span class="break-word">{{
                            data.personal.linkedin }}</span>
                    </li>
                </ul>
            </div>

            <div class="mb-5" v-if="data.personal.summary">
                <div class="ribbon-header" :style="{ backgroundColor: accentColor }">
                    <i class="bi bi-info-circle-fill me-2"></i> OBJECTIVE
                </div>
                <p class="section-text">
                    {{ data.personal.summary }}
                </p>
            </div>

            <div class="mb-5" v-if="data.skills.length">
                <div class="ribbon-header" :style="{ backgroundColor: accentColor }">
                    <i class="bi bi-tools me-2"></i> SKILLS
                </div>
                <div class="skills-list">
                    <div v-for="(skill, i) in data.skills" :key="i" class="skill-item">
                        <span class="fw-bold">{{ skill.name }}</span>
                        <div class="progress-bar-bg">
                            <div class="progress-bar-fill"
                                :style="{ width: getSkillLevel(skill.level), backgroundColor: accentColor }"></div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="mb-5" v-if="data.references && data.references.length">
                <div class="ribbon-header" :style="{ backgroundColor: accentColor }">
                    <i class="bi bi-people-fill me-2"></i> REFERENCES
                </div>
                <div v-for="(ref, i) in data.references" :key="i" class="mb-3">
                    <div class="fw-bold">{{ ref.name }}</div>
                    <div class="small text-muted">{{ ref.company }}</div>
                    <div class="small">{{ ref.phone }}</div>
                </div>
            </div>

        </aside>

        <main class="right-col">

            <section class="mb-5" v-if="data.education.length">
                <div class="ribbon-header-right" :style="{ backgroundColor: accentColor }">
                    <i class="bi bi-mortarboard-fill me-2"></i> EDUCATION
                </div>

                <div class="timeline">
                    <div class="timeline-line" :style="{ backgroundColor: '#e0e0e0' }"></div>

                    <div v-for="(edu, i) in data.education" :key="i" class="timeline-item">
                        <div class="timeline-dot" :style="{ backgroundColor: accentColor }"></div>
                        <div class="time-date text-muted mb-1">{{ edu.startDate }} - {{ edu.endDate }}</div>
                        <h4 class="item-title text-uppercase">{{ edu.school }}</h4>
                        <div class="item-subtitle mb-2">{{ edu.degree }}</div>
                        <p class="item-desc" v-if="edu.description">{{ edu.description }}</p>
                    </div>
                </div>
            </section>

            <section class="mb-5" v-if="data.experience.length">
                <div class="ribbon-header-right" :style="{ backgroundColor: accentColor }">
                    <i class="bi bi-briefcase-fill me-2"></i> WORK EXPERIENCE
                </div>

                <div class="timeline">
                    <div class="timeline-line" :style="{ backgroundColor: '#e0e0e0' }"></div>

                    <div v-for="(job, i) in data.experience" :key="i" class="timeline-item">
                        <div class="timeline-dot" :style="{ backgroundColor: accentColor }"></div>
                        <div class="time-date text-muted mb-1">{{ job.startDate }} - {{ job.endDate }}</div>
                        <h4 class="item-title text-uppercase">{{ job.company }}</h4>
                        <div class="item-subtitle fst-italic mb-2">{{ job.title }}</div>
                        <p class="item-desc">{{ job.description }}</p>
                    </div>
                </div>
            </section>

            <section class="mb-5" v-if="data.projects && data.projects.length">
                <div class="ribbon-header-right" :style="{ backgroundColor: accentColor }">
                    <i class="bi bi-kanban-fill me-2"></i> ACTIVITIES / PROJECTS
                </div>

                <div class="timeline">
                    <div class="timeline-line" :style="{ backgroundColor: '#e0e0e0' }"></div>

                    <div v-for="(proj, i) in data.projects" :key="i" class="timeline-item">
                        <div class="timeline-dot" :style="{ backgroundColor: accentColor }"></div>
                        <h4 class="item-title">{{ proj.title }}</h4>
                        <a v-if="proj.link" :href="proj.link" class="small mb-2 d-block"
                            :style="{ color: accentColor }">{{ proj.link }}</a>
                        <p class="item-desc">{{ proj.description }}</p>
                    </div>
                </div>
            </section>

            <section class="mb-5" v-if="data.certifications && data.certifications.length">
                <div class="ribbon-header-right" :style="{ backgroundColor: accentColor }">
                    <i class="bi bi-award-fill me-2"></i> HONORS & AWARDS
                </div>

                <div class="timeline">
                    <div class="timeline-line" :style="{ backgroundColor: '#e0e0e0' }"></div>

                    <div v-for="(cert, i) in data.certifications" :key="i" class="timeline-item">
                        <div class="timeline-dot" :style="{ backgroundColor: accentColor }"></div>
                        <div class="time-date text-muted mb-1" v-if="cert.date">{{ cert.date }}</div>
                        <h4 class="item-title">{{ cert.name }}</h4>
                        <div class="item-subtitle">{{ cert.issuer }}</div>
                    </div>
                </div>
            </section>

        </main>
    </div>
</template>

<script setup>
import defaultAvatar from '@/assets/images/default-avatar.png';
defineProps(['data', 'accentColor']);

const getSkillLevel = (level) => {
    if (['Expert', 'Native'].includes(level)) return '100%';
    if (['Advanced', 'Fluent'].includes(level)) return '80%';
    if (['Intermediate', 'Conversational'].includes(level)) return '60%';
    return '40%';
};
</script>

<style scoped>
/* FONT: Open Sans or Roboto is good here */
.template-5 {
    width: 210mm;
    min-height: 297mm;
    background: white;
    display: grid;
    grid-template-columns: 35% 65%;
    font-family: 'Open Sans', sans-serif;
    color: #333;
}

/* --- LEFT COLUMN --- */
.left-col {
    padding: 40px 25px;
    border-right: 1px solid #f0f0f0;
    /* Subtle separator */
}

.header-section {
    text-align: center;
    margin-bottom: 40px;
}

.name {
    font-size: 1.8rem;
    font-weight: 700;
    text-transform: uppercase;
    margin: 0;
    line-height: 1.2;
}

.role {
    font-size: 1rem;
    margin-top: 5px;
    font-weight: 400;
}

/* Photo with Vertical Stripe Accent */
.photo-wrapper {
    position: relative;
    width: 140px;
    height: 140px;
    margin: 20px auto 0;
    display: flex;
    justify-content: center;
    align-items: center;
}

.photo-stripe {
    position: absolute;
    top: -20px;
    bottom: -20px;
    left: 50%;
    transform: translateX(-50%);
    width: 40px;
    z-index: 0;
    opacity: 0.2;
    /* Lighter shade of accent */
}

.photo-frame {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    overflow: hidden;
    position: relative;
    z-index: 1;
    background: white;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
}

.photo-frame img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

/* Left Ribbon Headers */
.ribbon-header {
    color: white;
    padding: 8px 15px;
    font-weight: 700;
    text-transform: uppercase;
    font-size: 0.95rem;
    margin-bottom: 20px;
    position: relative;
    /* The "Flag" Cutout Shape on the right */
    clip-path: polygon(0 0, 100% 0, 95% 50%, 100% 100%, 0 100%);
}

.info-list {
    list-style: none;
    padding: 0;
    font-size: 0.85rem;
}

.info-list li {
    margin-bottom: 12px;
    display: flex;
    align-items: flex-start;
    gap: 10px;
}

.icon {
    font-size: 1rem;
    margin-top: 2px;
}

.break-word {
    word-break: break-all;
}

.section-text {
    font-size: 0.9rem;
    line-height: 1.6;
    text-align: justify;
    color: #555;
}

/* Skills */
.skill-item {
    margin-bottom: 10px;
}

.progress-bar-bg {
    height: 6px;
    background-color: #eee;
    border-radius: 3px;
    margin-top: 4px;
}

.progress-bar-fill {
    height: 100%;
    border-radius: 3px;
}

/* --- RIGHT COLUMN --- */
.right-col {
    padding: 40px 30px;
}

/* Right Ribbon Headers (Arrow Pointing Right) */
.ribbon-header-right {
    color: white;
    padding: 8px 20px;
    font-weight: 700;
    text-transform: uppercase;
    font-size: 1rem;
    margin-bottom: 25px;
    position: relative;
    /* Distinct shape for right column */
    clip-path: polygon(0 0, 95% 0, 100% 50%, 95% 100%, 0 100%);
}

/* Timeline Logic */
.timeline {
    position: relative;
    padding-left: 20px;
    /* Space for dots */
}

.timeline-line {
    position: absolute;
    left: 6px;
    /* Center of dot */
    top: 5px;
    bottom: 0;
    width: 2px;
}

.timeline-item {
    position: relative;
    margin-bottom: 30px;
    padding-left: 20px;
}

.timeline-dot {
    position: absolute;
    left: 0;
    /* Aligns with line at left:6px if dot is 14px? No. */
    left: 0px;
    top: 5px;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    border: 3px solid white;
    /* Gap effect */
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.1);
    z-index: 1;
}

/* Content Styling */
.time-date {
    font-size: 0.85rem;
    font-weight: 600;
}

.item-title {
    font-weight: 700;
    font-size: 1.05rem;
    margin: 0;
    color: #222;
}

.item-subtitle {
    font-size: 0.95rem;
    color: #555;
}

.item-desc {
    font-size: 0.9rem;
    line-height: 1.6;
    color: #444;
    margin-top: 5px;
    white-space: pre-line;
}

/* Print Optimization */
@media print {
    .template-5 {
        width: 210mm;
        height: 297mm;
        -webkit-print-color-adjust: exact;
    }
}
</style>