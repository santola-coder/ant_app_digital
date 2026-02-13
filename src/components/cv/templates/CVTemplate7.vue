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

            <div class="section-block">
                <div class="ribbon-header" :style="{ backgroundColor: accentColor }">
                    <span class="ribbon-text"><i class="bi bi-person-lines-fill me-2"></i> CONTACTS</span>
                </div>
                <ul class="info-list">
                    <li v-if="data.personal.location">
                        <i class="bi bi-geo-alt-fill icon" :style="{ color: accentColor }"></i>
                        <span>{{ data.personal.location }}</span>
                    </li>
                    <li v-if="data.personal.phone">
                        <i class="bi bi-telephone-fill icon" :style="{ color: accentColor }"></i>
                        <span>{{ data.personal.phone }}</span>
                    </li>
                    <li v-if="data.personal.email">
                        <i class="bi bi-envelope-fill icon" :style="{ color: accentColor }"></i>
                        <span class="break-word">{{ data.personal.email }}</span>
                    </li>
                    <li v-if="data.personal.website">
                        <i class="bi bi-globe icon" :style="{ color: accentColor }"></i>
                        <span class="break-word">{{ data.personal.website }}</span>
                    </li>
                    <li v-if="data.personal.linkedin">
                        <i class="bi bi-linkedin icon" :style="{ color: accentColor }"></i>
                        <span class="break-word">{{ data.personal.linkedin }}</span>
                    </li>
                </ul>
            </div>

            <div class="section-block" v-if="data.personal.summary">
                <div class="ribbon-header" :style="{ backgroundColor: accentColor }">
                    <span class="ribbon-text"><i class="bi bi-info-circle-fill me-2"></i> OBJECTIVE</span>
                </div>
                <p class="section-text">
                    {{ data.personal.summary }}
                </p>
            </div>

            <div class="section-block" v-if="data.skills.length">
                <div class="ribbon-header" :style="{ backgroundColor: accentColor }">
                    <span class="ribbon-text"><i class="bi bi-tools me-2"></i> SKILLS</span>
                </div>
                <div class="skills-list">
                    <div v-for="(skill, i) in data.skills" :key="i" class="skill-item">
                        <span class="skill-name">{{ skill.name }}</span>
                        <div class="progress-bar-bg">
                            <div class="progress-bar-fill"
                                :style="{ width: getSkillLevel(skill.level), backgroundColor: accentColor }"></div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="section-block" v-if="data.references && data.references.length">
                <div class="ribbon-header" :style="{ backgroundColor: accentColor }">
                    <span class="ribbon-text"><i class="bi bi-people-fill me-2"></i> REFERENCES</span>
                </div>
                <div v-for="(ref, i) in data.references" :key="i" class="ref-item">
                    <div class="item-bold">{{ ref.name }}</div>
                    <div class="item-small">{{ ref.company }}</div>
                    <div class="item-small">{{ ref.phone }}</div>
                </div>
            </div>

        </aside>

        <main class="right-col">

            <section class="section-block" v-if="data.education.length">
                <div class="ribbon-header-right" :style="{ backgroundColor: accentColor }">
                    <span class="ribbon-text"><i class="bi bi-mortarboard-fill me-2"></i> EDUCATION</span>
                    <div class="ribbon-fold" :style="{ borderTopColor: accentColor, borderRightColor: accentColor }">
                    </div>
                </div>

                <div class="timeline">
                    <div class="timeline-line"></div>

                    <div v-for="(edu, i) in data.education" :key="i" class="timeline-item">
                        <div class="timeline-dot" :style="{ backgroundColor: accentColor }"></div>
                        <div class="time-date">{{ edu.startDate }} - {{ edu.endDate }}</div>
                        <h4 class="timeline-title">{{ edu.school }}</h4>
                        <div class="timeline-subtitle">{{ edu.degree }}</div>
                        <p class="timeline-desc" v-if="edu.description">{{ edu.description }}</p>
                    </div>
                </div>
            </section>

            <section class="section-block" v-if="data.experience.length">
                <div class="ribbon-header-right" :style="{ backgroundColor: accentColor }">
                    <span class="ribbon-text"><i class="bi bi-briefcase-fill me-2"></i> WORK EXPERIENCE</span>
                    <div class="ribbon-fold" :style="{ borderTopColor: accentColor, borderRightColor: accentColor }">
                    </div>
                </div>

                <div class="timeline">
                    <div class="timeline-line"></div>

                    <div v-for="(job, i) in data.experience" :key="i" class="timeline-item">
                        <div class="timeline-dot" :style="{ backgroundColor: accentColor }"></div>
                        <div class="time-date">{{ job.startDate }} - {{ job.endDate }}</div>
                        <h4 class="timeline-title">{{ job.company }}</h4>
                        <div class="timeline-subtitle italic">{{ job.title }}</div>
                        <p class="timeline-desc">{{ job.description }}</p>
                    </div>
                </div>
            </section>

            <section class="section-block" v-if="data.projects && data.projects.length">
                <div class="ribbon-header-right" :style="{ backgroundColor: accentColor }">
                    <span class="ribbon-text"><i class="bi bi-kanban-fill me-2"></i> ACTIVITIES</span>
                    <div class="ribbon-fold" :style="{ borderTopColor: accentColor, borderRightColor: accentColor }">
                    </div>
                </div>

                <div class="timeline">
                    <div class="timeline-line"></div>

                    <div v-for="(proj, i) in data.projects" :key="i" class="timeline-item">
                        <div class="timeline-dot" :style="{ backgroundColor: accentColor }"></div>
                        <h4 class="timeline-title">{{ proj.title }}</h4>
                        <a v-if="proj.link" :href="proj.link" class="item-link" :style="{ color: accentColor }">{{
                            proj.link }}</a>
                        <p class="timeline-desc">{{ proj.description }}</p>
                    </div>
                </div>
            </section>

            <section class="section-block" v-if="data.certifications && data.certifications.length">
                <div class="ribbon-header-right" :style="{ backgroundColor: accentColor }">
                    <span class="ribbon-text"><i class="bi bi-award-fill me-2"></i> HONORS & AWARDS</span>
                    <div class="ribbon-fold" :style="{ borderTopColor: accentColor, borderRightColor: accentColor }">
                    </div>
                </div>

                <div class="timeline">
                    <div class="timeline-line"></div>

                    <div v-for="(cert, i) in data.certifications" :key="i" class="timeline-item">
                        <div class="timeline-dot" :style="{ backgroundColor: accentColor }"></div>
                        <div class="time-date" v-if="cert.date">{{ cert.date }}</div>
                        <h4 class="timeline-title">{{ cert.name }}</h4>
                        <div class="timeline-subtitle">{{ cert.issuer }}</div>
                    </div>
                </div>
            </section>

        </main>
    </div>
</template>

<script setup>
import defaultAvatar from '@/assets/images/default-avatar.png';
defineProps(['data', 'accentColor']);
// const props = defineProps({
//     data: Object,
//     accentColor: {
//         type: String,
//         default: '#e3867d'
//     }
// });

const getSkillLevel = (level) => {
    if (['Expert', 'Native'].includes(level)) return '100%';
    if (['Advanced', 'Fluent'].includes(level)) return '80%';
    if (['Intermediate', 'Conversational'].includes(level)) return '60%';
    return '40%';
};
</script>

<style scoped>
/* Scoped styles ensure independence from main.css */
.template-5 {
    width: 210mm;
    min-height: 297mm;
    background: white;
    display: grid;
    grid-template-columns: 35% 65%;
    font-family: 'Open Sans', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    color: #333;
    line-height: 1.5;
}

/* --- LEFT COLUMN --- */
.left-col {
    padding: 40px 25px;
    border-right: 1px solid #eeeeee;
}

.header-section {
    text-align: center;
    margin-bottom: 40px;
}

.name {
    font-size: 1.8rem;
    font-weight: 800;
    text-transform: uppercase;
    margin: 0;
    line-height: 1.2;
    letter-spacing: 0.5px;
    color: #222;
}

.role {
    font-size: 1.1rem;
    margin-top: 5px;
    font-weight: 500;
}

/* Photo Styling */
.photo-wrapper {
    position: relative;
    width: 140px;
    height: 140px;
    margin: 25px auto 0;
    display: flex;
    justify-content: center;
    align-items: center;
}

.photo-stripe {
    position: absolute;
    top: -25px;
    bottom: -25px;
    left: 50%;
    transform: translateX(-50%);
    width: 40px;
    z-index: 0;
    opacity: 0.25;
}

.photo-frame {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    overflow: hidden;
    position: relative;
    z-index: 1;
    background: white;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
}

.photo-frame img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

/* Section Blocks */
.section-block {
    margin-bottom: 35px;
}

/* Left Ribbon */
.ribbon-header {
    color: white;
    padding: 8px 15px;
    font-weight: 700;
    text-transform: uppercase;
    font-size: 0.9rem;
    margin-bottom: 20px;
    position: relative;
    clip-path: polygon(0 0, 100% 0, 95% 50%, 100% 100%, 0 100%);
}

/* Lists */
.info-list {
    list-style: none;
    padding: 0;
    margin: 0;
    font-size: 0.85rem;
    color: #555;
}

.info-list li {
    margin-bottom: 12px;
    display: flex;
    align-items: flex-start;
    gap: 10px;
}

.icon {
    font-size: 1rem;
    margin-top: 1px;
}

.break-word {
    word-break: break-all;
}

.section-text {
    font-size: 0.85rem;
    line-height: 1.6;
    text-align: left;
    color: #555;
}

/* Skills */
.skills-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.skill-item {
    width: 100%;
}

.skill-name {
    font-weight: 700;
    font-size: 0.8rem;
    text-transform: uppercase;
    color: #444;
}

.progress-bar-bg {
    height: 7px;
    background-color: #eee;
    border-radius: 4px;
    margin-top: 4px;
}

.progress-bar-fill {
    height: 100%;
    border-radius: 4px;
}

/* References */
.ref-item {
    margin-bottom: 15px;
}

.item-bold {
    font-weight: 700;
    font-size: 0.9rem;
    color: #333;
}

.item-small {
    font-size: 0.85rem;
    color: #666;
}


/* --- RIGHT COLUMN --- */
.right-col {
    padding: 40px 30px;
}

/* Right Ribbon */
.ribbon-header-right {
    color: white;
    padding: 8px 30px 8px 20px;
    font-weight: 700;
    text-transform: uppercase;
    font-size: 1rem;
    margin-bottom: 25px;
    position: relative;
    display: inline-block;
    min-width: 250px;
    clip-path: polygon(0 0, 100% 0, 95% 50%, 100% 100%, 0 100%);
}

.ribbon-fold {
    position: absolute;
    left: -8px;
    bottom: -8px;
    width: 0;
    height: 0;
    border-style: solid;
    border-width: 0 8px 8px 0;
    border-color: transparent;
    filter: brightness(0.6);
    z-index: -1;
}

/* Timeline */
.timeline {
    position: relative;
    padding-left: 18px;
}

.timeline-line {
    position: absolute;
    left: 5px;
    top: 5px;
    bottom: 0;
    width: 2px;
    background-color: #e0e0e0;
}

.timeline-item {
    position: relative;
    margin-bottom: 30px;
    padding-left: 25px;
}

.timeline-dot {
    position: absolute;
    left: 0px;
    top: 6px;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    border: 2px solid white;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.1);
    z-index: 1;
}

/* Timeline Content */
.time-date {
    font-size: 0.85rem;
    font-weight: 600;
    color: #777;
    letter-spacing: 0.5px;
    margin-bottom: 4px;
}

.timeline-title {
    font-weight: 800;
    font-size: 1.05rem;
    margin: 0;
    color: #222;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

.timeline-subtitle {
    font-size: 0.95rem;
    color: #444;
    font-weight: 600;
    margin-bottom: 6px;
}

.italic {
    font-style: italic;
}

.timeline-desc {
    font-size: 0.9rem;
    line-height: 1.6;
    color: #555;
    white-space: pre-line;
}

.item-link {
    font-size: 0.85rem;
    display: block;
    margin-bottom: 5px;
    text-decoration: none;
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