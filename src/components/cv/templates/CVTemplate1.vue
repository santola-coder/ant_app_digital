<template>
    <div class="a4-page template-3">

        <div class="bg-layer-left"></div>
        <div class="bg-layer-right"></div>

        <div class="header-banner" :style="{ backgroundColor: accentColor }">
            <div class="header-content">
                <h1 class="name">{{ data.personal.fullName }}</h1>
                <p class="role">{{ data.personal.title }}</p>
            </div>
        </div>

        <div class="photo-container">
            <div class="photo-frame">
                <img :src="data.personal.photo || defaultAvatar" alt="Profile" />
            </div>
        </div>

        <div class="content-grid">

            <main class="left-col">

                <div class="photo-spacer"></div>

                <section class="main-section" v-if="data.education.length">
                    <div class="section-banner" :style="{ backgroundColor: accentColor }">
                        <h3>EDUCATION</h3>
                    </div>
                    <div class="section-body">
                        <div v-for="(edu, i) in data.education" :key="i" class="item-block">
                            <div class="square-bullet" :style="{ backgroundColor: accentColor }"></div>
                            <div class="item-content">
                                <div class="date-range">{{ edu.startDate }} - {{ edu.endDate }}</div>
                                <h4 class="degree">{{ edu.degree }}</h4>
                                <div class="school">{{ edu.school }}</div>
                                <p class="desc" v-if="edu.description">{{ edu.description }}</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section class="main-section" v-if="data.experience.length">
                    <div class="section-banner" :style="{ backgroundColor: accentColor }">
                        <h3>EXPERIENCE</h3>
                    </div>
                    <div class="section-body">
                        <div v-for="(job, i) in data.experience" :key="i" class="item-block">
                            <div class="square-bullet" :style="{ backgroundColor: accentColor }"></div>
                            <div class="item-content">
                                <div class="date-range">{{ job.startDate }} - {{ job.endDate }}</div>
                                <h4 class="job-title">{{ job.title }}</h4>
                                <div class="company">{{ job.company }}</div>
                                <p class="desc">{{ job.description }}</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section class="main-section" v-if="data.personal.summary">
                    <div class="section-banner" :style="{ backgroundColor: accentColor }">
                        <h3>PROFILE</h3>
                    </div>
                    <div class="section-body px-3 mt-3">
                        <p class="text-muted small">{{ data.personal.summary }}</p>
                    </div>
                </section>

            </main>

            <aside class="right-col">

                <div class="sidebar-spacer"></div>

                <div class="sb-box">
                    <div class="sb-title-box" :style="{ borderColor: accentColor }">
                        <h3>CONTACT ME</h3>
                    </div>

                    <ul class="contact-list">
                        <li v-if="data.personal.location">
                            <i class="bi bi-geo-alt-fill" :style="{ color: accentColor }"></i>
                            <span>{{ data.personal.location }}</span>
                        </li>
                        <li v-if="data.personal.website">
                            <i class="bi bi-globe" :style="{ color: accentColor }"></i>
                            <span>{{ data.personal.website }}</span>
                        </li>
                        <li v-if="data.personal.email">
                            <i class="bi bi-envelope-fill" :style="{ color: accentColor }"></i>
                            <span>{{ data.personal.email }}</span>
                        </li>
                        <li v-if="data.personal.phone">
                            <i class="bi bi-telephone-fill" :style="{ color: accentColor }"></i>
                            <span>{{ data.personal.phone }}</span>
                        </li>
                        <li v-if="data.personal.linkedin">
                            <i class="bi bi-linkedin" :style="{ color: accentColor }"></i>
                            <span>{{ data.personal.linkedin }}</span>
                        </li>
                    </ul>
                </div>

                <div class="sb-box" v-if="data.skills.length">
                    <div class="sb-title-box" :style="{ borderColor: accentColor }">
                        <h3>PRO SKILLS</h3>
                    </div>

                    <div class="skills-list">
                        <div v-for="(skill, i) in data.skills" :key="i" class="skill-item">
                            <div class="skill-name">{{ skill.name }}</div>
                            <div class="progress-bar-bg">
                                <div class="progress-bar-fill"
                                    :style="{ width: getSkillLevel(skill.level), backgroundColor: accentColor }">
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="sb-box" v-if="data.languages.length">
                    <div class="sb-title-box" :style="{ borderColor: accentColor }">
                        <h3>LANGUAGES</h3>
                    </div>
                    <div class="skills-list">
                        <div v-for="(lang, i) in data.languages" :key="i" class="skill-item">
                            <div class="skill-name">{{ lang.name }}</div>
                            <div class="progress-bar-bg">
                                <div class="progress-bar-fill"
                                    :style="{ width: getSkillLevel(lang.proficiency), backgroundColor: accentColor }">
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </aside>

        </div>
    </div>
</template>

<script setup>
    import defaultAvatar from '@/assets/images/default-avatar.png';
    defineProps(['data', 'accentColor']);

// Helper to fake progress bars based on text levels
const getSkillLevel = (level) => {
    if (['Expert', 'Native'].includes(level)) return '100%';
    if (['Advanced', 'Fluent'].includes(level)) return '80%';
    if (['Intermediate', 'Conversational'].includes(level)) return '60%';
    return '40%';
};
</script>

<style scoped>
/* GOOGLE FONTS NEEDED: 'Roboto' or 'Open Sans' works best here */
.text-muted {
    color: var(--text-muted, #6c757d) !important;
}

.template-3 {
    width: 210mm;
    min-height: 297mm;
    background: white;
    font-family: 'Roboto', sans-serif;
    /* color: #333; */
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    color: var(--color-text, #212529);
}

/* --- BACKGROUND LAYERS --- */
/* The dark sidebar background */
.bg-layer-right {
    position: absolute;
    top: 0;
    bottom: 0;
    right: 0;
    width: 40%;
    /* Right column width */
    background-color: #2b2b2b;
    /* Dark Grey */
    z-index: 0;
}

.bg-layer-left {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    width: 60%;
    background-color: white;
    z-index: 0;
}

/* --- HEADER BANNER --- */
.header-banner {
    position: absolute;
    top: 70px;
    right: 0;
    width: 65%;
    /* Spans from mid-left to right edge */
    height: 90px;
    z-index: 10;
    display: flex;
    align-items: center;
    padding-left: 40px;
    /* Space for photo overlap */
    color: white;
}

.name {
    font-size: 2rem;
    font-weight: 700;
    text-transform: uppercase;
    margin: 0;
    line-height: 1;
}

.role {
    font-size: 1rem;
    text-transform: uppercase;
    margin: 5px 0 0 0;
    letter-spacing: 2px;
    font-weight: 300;
}

/* --- PROFILE PHOTO --- */
.photo-container {
    position: absolute;
    top: 30px;
    left: 10%;
    /* Adjust to center in left column visually */
    width: 170px;
    height: 170px;
    z-index: 20;
}

.photo-frame {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    border: 10px solid #2b2b2b;
    /* Thick dark border */
    overflow: hidden;
    background: white;
}

.photo-frame img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

/* --- GRID CONTENT --- */
.content-grid {
    display: grid;
    grid-template-columns: 60% 40%;
    width: 100%;
    height: 100%;
    position: relative;
    z-index: 5;
    /* Above bg, below header */
    flex-grow: 1;
}

/* LEFT COLUMN */
.left-col {
    padding: 40px;
}

.photo-spacer {
    height: 180px;
    /* Push content down below header/photo */
}

.main-section {
    margin-bottom: 40px;
}

.section-banner {
    width: 100%;
    padding: 8px 0;
    text-align: center;
    color: white;
    margin-bottom: 25px;
    text-transform: uppercase;
    font-weight: 700;
    letter-spacing: 2px;
    font-size: 1rem;
}

.item-block {
    display: flex;
    gap: 15px;
    margin-bottom: 25px;
}

.square-bullet {
    width: 12px;
    height: 12px;
    margin-top: 6px;
    /* Align with title */
    flex-shrink: 0;
}

.date-range {
    font-size: 0.85rem;
    font-weight: 700;
    color: #555;
    margin-bottom: 2px;
}

.degree,
.job-title {
    font-size: 1rem;
    font-weight: 700;
    text-transform: uppercase;
    margin: 0;
    color: #222;
}

.school,
.company {
    font-size: 0.9rem;
    font-weight: 500;
    color: #666;
    margin-bottom: 5px;
    text-transform: uppercase;
}

.desc {
    font-size: 0.9rem;
    line-height: 1.5;
    color: #444;
}

/* RIGHT COLUMN (SIDEBAR) */
.right-col {
    padding: 40px;
    color: white;
}

.sidebar-spacer {
    height: 160px;
    /* Push down past header banner */
}

.sb-box {
    margin-bottom: 40px;
}

.sb-title-box {
    border: 2px solid;
    /* Color via inline style */
    padding: 8px;
    text-align: center;
    margin-bottom: 25px;
}

.sb-title-box h3 {
    margin: 0;
    font-size: 1rem;
    font-weight: 400;
    text-transform: uppercase;
    letter-spacing: 1px;
}

.contact-list {
    list-style: none;
    padding: 0;
    font-size: 0.85rem;
}

.contact-list li {
    margin-bottom: 15px;
    display: flex;
    gap: 10px;
    align-items: flex-start;
    line-height: 1.4;
}

.contact-list i {
    font-size: 1rem;
    margin-top: 2px;
}

/* Skills */
.skill-item {
    margin-bottom: 12px;
}

.skill-name {
    font-size: 0.85rem;
    text-transform: uppercase;
    margin-bottom: 4px;
    letter-spacing: 0.5px;
}

.progress-bar-bg {
    width: 100%;
    height: 8px;
    background-color: #444;
    /* Darker grey for track */
}

.progress-bar-fill {
    height: 100%;
    /* width and color set inline */
}

/* Footer Socials (Not implemented in data, but space allows) */
</style>