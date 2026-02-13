<template>
    <div class="a4-page template-3">
        <aside class="sidebar">
            <div class="photo-container" v-if="data.personal.photo">
                <img :src="data.personal.photo || defaultAvatar" alt="Profile" />
            </div>

            <div class="sb-content">
                <h2 class="sb-head">Contact</h2>
                <div class="contact-item" v-if="data.personal.email">{{ data.personal.email }}</div>
                <div class="contact-item" v-if="data.personal.phone">{{ data.personal.phone }}</div>
                <div class="contact-item" v-if="data.personal.location">{{ data.personal.location }}</div>
                <div class="contact-item" v-if="data.personal.website">{{ data.personal.website }}</div>

                <h2 class="sb-head mt-5">Education</h2>
                <div v-for="(edu, i) in data.education" :key="i" class="mb-3">
                    <div class="fw-bold">{{ edu.degree }}</div>
                    <div class="text-white-50 small">{{ edu.school }}</div>
                    <div class="text-white-50 small">{{ edu.startDate }} - {{ edu.endDate }}</div>
                </div>

                <h2 class="sb-head mt-5">Skills</h2>
                <div class="skills-grid">
                    <span v-for="(s, i) in data.skills" :key="i" class="badge bg-white text-dark">{{ s.name }}</span>
                </div>
            </div>
        </aside>

        <main class="main">
            <div class="header">
                <h1 class="name">{{ data.personal.fullName }}</h1>
                <div class="role-box" :style="{ backgroundColor: accentColor }">{{ data.personal.title }}</div>
            </div>

            <div class="profile-summary">
                <p>{{ data.personal.summary }}</p>
            </div>

            <h3 class="section-head" :style="{ borderBottomColor: accentColor }">Experience</h3>
            <div v-for="(job, i) in data.experience" :key="i" class="job-row">
                <div class="job-left">
                    <div class="job-date">{{ job.startDate }} - {{ job.endDate }}</div>
                    <div class="job-company">{{ job.company }}</div>
                </div>
                <div class="job-right">
                    <h4 class="job-title">{{ job.title }}</h4>
                    <p class="job-desc">{{ job.description }}</p>
                </div>
            </div>
        </main>
    </div>
</template>

<script setup>
import defaultAvatar from '@/assets/images/default-avatar.png';
defineProps(['data', 'accentColor']);
</script>

<style scoped>
.template-3 {
    display: grid;
    grid-template-columns: 30% 70%;
    width: 210mm;
    min-height: 297mm;
    background: white;
    font-family: 'Inter', sans-serif;
}

.sidebar {
    background: #1e293b;
    color: white;
    padding: 30px 20px;
}

.photo-container img {
    width: 120px;
    height: 120px;
    object-fit: cover;
    border-radius: 50%;
    margin: 0 auto 30px;
    display: block;
    border: 3px solid rgba(255, 255, 255, 0.2);
}

.sb-head {
    font-family: 'Oswald', sans-serif;
    text-transform: uppercase;
    font-size: 1.1rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.2);
    padding-bottom: 5px;
    margin-bottom: 15px;
    letter-spacing: 1px;
}

.contact-item {
    font-size: 0.85rem;
    margin-bottom: 8px;
    word-break: break-all;
    opacity: 0.9;
}

.skills-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
}

.main {
    padding: 40px;
}

.name {
    font-family: 'Oswald', sans-serif;
    font-size: 3rem;
    text-transform: uppercase;
    line-height: 1;
    margin: 0;
    color: #1e293b;
}

.role-box {
    display: inline-block;
    padding: 5px 15px;
    color: white;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1px;
    font-size: 0.9rem;
    margin-top: 10px;
    margin-bottom: 25px;
}

.profile-summary {
    font-size: 0.95rem;
    line-height: 1.6;
    color: #475569;
    margin-bottom: 40px;
}

.section-head {
    font-family: 'Oswald', sans-serif;
    text-transform: uppercase;
    font-size: 1.3rem;
    margin-bottom: 25px;
    border-bottom: 3px solid #000;
    padding-bottom: 5px;
}

.job-row {
    display: grid;
    grid-template-columns: 25% 75%;
    gap: 15px;
    margin-bottom: 25px;
    page-break-inside: avoid;
}

.job-date {
    font-weight: 700;
    font-size: 0.85rem;
}

.job-company {
    font-size: 0.85rem;
    color: #64748b;
}

.job-title {
    font-weight: 700;
    font-size: 1rem;
    margin: 0 0 5px 0;
}

.job-desc {
    font-size: 0.9rem;
    line-height: 1.5;
    color: #334155;
}
</style>