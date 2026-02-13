<template>
    <div class="a4-page template-1">

        <aside class="sidebar">
            <div class="photo-area" v-if="data.personal.photo">
                <img :src="data.personal.photo || defaultAvatar" alt="Profile" />
            </div>

            <div class="sidebar-content">
                <div class="section mb-4">
                    <h4 class="sidebar-title">Contact</h4>
                    <ul class="info-list">
                        <li v-if="data.personal.phone"><i class="bi bi-telephone-fill"></i> {{ data.personal.phone }}
                        </li>
                        <li v-if="data.personal.email"><i class="bi bi-envelope-fill"></i> {{ data.personal.email }}
                        </li>
                        <li v-if="data.personal.location"><i class="bi bi-geo-alt-fill"></i> {{ data.personal.location
                        }}</li>
                        <li v-if="data.personal.website"><i class="bi bi-globe"></i> {{ data.personal.website }}</li>
                        <li v-if="data.personal.linkedin"><i class="bi bi-linkedin"></i> {{ data.personal.linkedin }}
                        </li>
                    </ul>
                </div>

                <div class="section mb-4" v-if="data.skills && data.skills.length">
                    <h4 class="sidebar-title">Skills</h4>
                    <div class="skills-wrap">
                        <span v-for="(skill, i) in data.skills" :key="i" class="skill-tag"
                            :style="{ borderColor: accentColor }">
                            {{ skill.name }}
                        </span>
                    </div>
                </div>

                <div class="section" v-if="data.languages && data.languages.length">
                    <h4 class="sidebar-title">Languages</h4>
                    <ul class="info-list">
                        <li v-for="(lang, i) in data.languages" :key="i">
                            <strong>{{ lang.name }}</strong> <span class="opacity-75">- {{ lang.proficiency }}</span>
                        </li>
                    </ul>
                </div>
            </div>
        </aside>

        <main class="main">
            <header class="header">
                <h1 class="name" :style="{ color: accentColor }">{{ data.personal.fullName }}</h1>
                <h2 class="role">{{ data.personal.title }}</h2>
                <p class="summary">{{ data.personal.summary }}</p>
            </header>

            <div class="divider" :style="{ backgroundColor: accentColor }"></div>

            <section class="section" v-if="data.experience.length">
                <h3 class="main-title" :style="{ color: accentColor }">Experience</h3>
                <div v-for="(job, i) in data.experience" :key="i" class="item-block">
                    <div class="d-flex justify-content-between mb-1">
                        <h4 class="item-title">{{ job.title }}</h4>
                        <span class="date">{{ job.startDate }} - {{ job.endDate }}</span>
                    </div>
                    <div class="company">{{ job.company }} <span v-if="job.location">| {{ job.location }}</span></div>
                    <p class="desc">{{ job.description }}</p>
                </div>
            </section>

            <section class="section" v-if="data.education.length">
                <h3 class="main-title" :style="{ color: accentColor }">Education</h3>
                <div v-for="(edu, i) in data.education" :key="i" class="item-block">
                    <div class="d-flex justify-content-between mb-1">
                        <h4 class="item-title">{{ edu.school }}</h4>
                        <span class="date">{{ edu.startDate }} - {{ edu.endDate }}</span>
                    </div>
                    <div class="company">{{ edu.degree }}</div>
                    <p class="desc">{{ edu.description }}</p>
                </div>
            </section>
        </main>
    </div>
</template>

<script setup>
import defaultAvatar from '@/assets/images/default-avatar.png';
defineProps(['data', 'accentColor']);
</script>

<style scoped>
.text-muted {
    color: var(--text-muted, #6c757d) !important;
}

.template-1 {
    display: grid;
    grid-template-columns: 32% 68%;
    width: 210mm;
    min-height: 297mm;
    background: white;
    font-family: 'Inter', sans-serif;
    color: var(--color-text, #212529);
}

/* SIDEBAR */
.sidebar {
    background-color: #f1f5f9;
    padding: 40px 25px;
    color: #334155;
}

.photo-area img {
    width: 140px;
    height: 140px;
    object-fit: cover;
    border-radius: 50%;
    margin: 0 auto 30px;
    display: block;
    border: 4px solid white;
}

.sidebar-title {
    text-transform: uppercase;
    font-weight: 700;
    font-size: 0.9rem;
    letter-spacing: 1px;
    margin-bottom: 15px;
    border-bottom: 2px solid #cbd5e1;
    padding-bottom: 5px;
}

.info-list {
    list-style: none;
    padding: 0;
    font-size: 0.85rem;
}

.info-list li {
    margin-bottom: 8px;
    display: flex;
    align-items: center;
    gap: 10px;
    word-break: break-all;
}

.skills-wrap {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}

.skill-tag {
    background: white;
    padding: 4px 10px;
    border-radius: 4px;
    font-size: 0.8rem;
    font-weight: 600;
    border-left: 3px solid;
}

/* MAIN */
.main {
    padding: 40px;
}

.name {
    font-weight: 800;
    font-size: 2.5rem;
    line-height: 1;
    text-transform: uppercase;
    margin-bottom: 5px;
}

.role {
    font-weight: 500;
    font-size: 1.2rem;
    color: #64748b;
    margin-bottom: 15px;
    letter-spacing: 1px;
    text-transform: uppercase;
}

.summary {
    font-size: 0.95rem;
    line-height: 1.6;
    color: #475569;
}

.divider {
    height: 4px;
    width: 50px;
    margin: 25px 0 35px;
}

.main-title {
    text-transform: uppercase;
    font-weight: 800;
    letter-spacing: 1px;
    font-size: 1.1rem;
    margin-bottom: 20px;
}

.item-block {
    margin-bottom: 25px;
    page-break-inside: avoid;
}

.item-title {
    font-weight: 700;
    font-size: 1.05rem;
    margin: 0;
}

.date {
    font-size: 0.85rem;
    font-weight: 600;
    color: #94a3b8;
}

.company {
    font-weight: 600;
    font-size: 0.9rem;
    color: #64748b;
    margin-bottom: 8px;
}

.desc {
    font-size: 0.92rem;
    line-height: 1.5;
    white-space: pre-line;
}
</style>