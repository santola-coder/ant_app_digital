<template>
  <div class="about-page animate-fade-in">
    <section class="hero-section text-center position-relative">
      <div class="hero-bg"></div>
      <div class="container position-relative z-1 py-5">
        <span class="badge badge-pill badge-custom mb-3">{{
          $t("about.badge")
        }}</span>
        <h1 class="display-4 fw-bold title-text">
          {{ $t("about.title") }}
          <span class="text-primary-gradient">{{
            $t("about.title_brand")
          }}</span>
        </h1>
        <p class="lead description-text mx-auto mt-3">
          {{ $t("about.description") }}
        </p>
      </div>
    </section>

    <section class="py-5">
      <div class="container">
        <div class="row align-items-center g-5">
          <div class="col-lg-6">
            <div class="image-stack">
              <div class="img-box main-img shadow-lg">
                <i class="bi bi-code-slash display-1 text-white opacity-25"></i>
              </div>
              <div class="img-box decorative-box shadow"></div>
            </div>
          </div>
          <div class="col-lg-6">
            <h5 class="text-primary fw-bold text-uppercase ls-2">
              {{ $t("about.journey_badge") }}
            </h5>
            <h2 class="fw-bold section-title mb-4">
              {{ $t("about.journey_title") }}
            </h2>
            <div class="story-content">
              <div v-for="(p, i) in storyParagraphs" :key="i" class="d-flex gap-3 mb-3">
                <div class="check-icon">
                  <i class="bi bi-check-circle-fill text-primary"></i>
                </div>
                <p class="text-muted mb-0">{{ p }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="py-5 section-alt">
      <div class="container">
        <div class="text-center mb-5">
          <h2 class="fw-bold section-title">{{ $t("about.values_title") }}</h2>
          <p class="text-muted">{{ $t("about.values_subtitle") }}</p>
        </div>
        <div class="row g-4">
          <div v-for="val in values" :key="val.title" class="col-md-6 col-lg-3">
            <div class="card custom-card h-100 border-0 p-3">
              <div class="card-body text-center">
                <div class="icon-box mb-4">
                  <i :class="['bi', val.icon]"></i>
                </div>
                <h5 class="fw-bold card-title mb-2">{{ val.title }}</h5>
                <p class="text-muted small mb-0">{{ val.desc }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="stats-section py-5">
      <div class="container">
        <div class="row text-center g-4">
          <div v-for="stat in stats" :key="stat.label" class="col-6 col-md-3 border-end-custom">
            <h2 class="fw-bold display-5 text-white mb-0">{{ stat.count }}</h2>
            <p class="text-white-50 small text-uppercase fw-bold">
              {{ stat.label }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="py-5">
      <div class="container">
        <div class="text-center mb-5">
          <h2 class="fw-bold section-title">{{ $t("about.team_title") }}</h2>
          <p class="text-muted">{{ $t("about.team_subtitle") }}</p>
        </div>

        <div class="row g-4 justify-content-center row-cols-1 row-cols-md-3 row-cols-lg-5">
          <div v-for="dev in developers" :key="dev.name" class="col">
            <div class="card custom-card team-card h-100 border-0">
              <div class="card-body text-center p-3 p-lg-4">
                <div class="avatar-ring mb-3" :style="{ borderColor: dev.color }">
                  <img v-if="dev.image" :src="dev.image" :alt="dev.name" class="avatar-img" />
                  <div v-else class="avatar" :style="{ backgroundColor: dev.color }">
                    {{ dev.initial }}
                  </div>
                </div>
                <h6 class="fw-bold card-title mb-1 text-nowrap">
                  {{ dev.name }}
                </h6>
                <small class="role-badge mb-2 d-inline-block" :style="{
                  color: dev.color,
                  backgroundColor: dev.color + '20',
                }">
                  {{ dev.role }}
                </small>
                <p class="text-muted small mt-2 mb-0 lh-sm">{{ dev.bio }}</p>
                <div class="mt-3 d-flex justify-content-center gap-2">
                  <a :href="dev.fbLink" target="_blank" class="btn btn-sm btn-icon-only"><i
                      class="bi bi-facebook"></i></a>
                  <a :href="dev.gitLink" target="_blank" class="btn btn-sm btn-icon-only"><i
                      class="bi bi-github"></i></a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

  <section class="py-5 text-center">
      <div class="container">
        <div class="cta-card bg-gradient-primary text-white p-5 rounded-5 shadow-lg position-relative overflow-hidden">

          <div class="position-relative z-2">
            <h2 class="display-5 fw-bold mb-4 title-text-white">
              {{ $t("about.cta_title") }}
            </h2>
            <p class="mb-5 opacity-75 fs-5 lead mx-auto" style="max-width: 700px;">
              {{ $t("about.cta_desc") }}
            </p>

            <router-link to="/contact-us"
              class="btn btn-light btn-lg px-5 rounded-pill fw-bold text-teal transition-transform">
              {{ $t("about.cta_btn") }}
            </router-link>
          </div>

          <div class="cta-circle"></div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { useI18n } from "vue-i18n";

import mouykea from '@/assets/images/developer-img/mouykea.jpg';
import sokneang from '@/assets/images/developer-img/sokneang.jpg';
import kimhab from '@/assets/images/developer-img/kimhab.jpg';
import tola from '@/assets/images/developer-img/tola.jpg';
import rathana from '@/assets/images/developer-img/rathana.jpg';

const { t } = useI18n();

// Computed Properties for Reactivity (Important for Language Switch)
const storyParagraphs = computed(() => [
  t("about.story_1"),
  t("about.story_2"),
  t("about.story_3"),
]);

const values = computed(() => [
  {
    title: t("about.val_mission"),
    icon: "bi-bullseye",
    desc: t("about.val_mission_desc"),
  },
  {
    title: t("about.val_student"),
    icon: "bi-people-fill",
    desc: t("about.val_student_desc"),
  },
  {
    title: t("about.val_innovation"),
    icon: "bi-lightbulb-fill",
    desc: t("about.val_innovation_desc"),
  },
  {
    title: t("about.val_growth"),
    icon: "bi-graph-up-arrow",
    desc: t("about.val_growth_desc"),
  },
]);

const stats = computed(() => [
  { count: "10+", label: t("about.stat_years") },
  { count: "5k+", label: t("about.stat_students") },
  { count: "20+", label: t("about.stat_instructors") },
  { count: "100%", label: t("about.stat_job") },
]);

// Developers Data (Names usually stay the same, but Bio could be translated if needed)
const developers = ref([
  { name: 'Lim Mouykea', role: 'Frontend Dev', image: mouykea, initial: 'MK', color: '#6366f1', bio: 'Vue, UX/UI Design', fbLink: 'https://www.facebook.com/mouykea.lim.16/', gitLink: 'https://github.com/LimMouykea' },
  { name: 'Sok Kimhab', role: 'Frontend Dev', image: kimhab, initial: 'KH', color: '#14b8a6', bio: 'Vue, UX/UI Design', fbLink: 'https://www.facebook.com/share/1DaTGybSmP/?mibextid=wwXIfr', gitLink: 'https://t.me/c/3428215450/1/2175' },
  { name: 'Lay Sokneang', role: 'Frontend Dev', image: sokneang, initial: 'SN', color: '#0ea5e9', bio: 'Vue, UX/UI Design', fbLink: 'https://www.facebook.com/share/1Aa1ZqYKaZ/?mibextid=wwXIfr', gitLink: 'https://github.com/sok-neang' },
  { name: 'San Tola', role: 'Frontend Dev', image: tola, initial: 'TL', color: '#f59e0b', bio: 'Vue, UX/UI Design', fbLink: 'https://www.facebook.com/Tola.SanST/', gitLink: 'https://github.com/santola-coder' },
  { name: 'Sim Rathana', role: 'Frontend Dev', image: rathana, initial: 'RT', color: '#ef4444', bio: 'Vue, UX/UI Design', fbLink: 'https://www.facebook.com/share/172ScYLNTr/', gitLink: 'https://github.com/simrathana' }
])
</script>

<style scoped>
/* =========================================
   GLOBAL VARIABLES MAP
   ========================================= */
.about-page {
  background-color: var(--color-bg);
  color: var(--color-text);
  overflow-x: hidden;
}

.text-muted {
  color: var(--input-placeholder) !important;
}

.section-title {
  color: var(--color-text);
}

.title-text {
  color: var(--color-text);
}

/* =========================================
   HERO SECTION
   ========================================= */
.hero-section {
  padding: 100px 0 80px;
}

.hero-bg {
  position: absolute;
  top: -50%;
  left: 50%;
  transform: translateX(-50%);
  width: 120%;
  height: 100%;
  background: radial-gradient(circle,
      rgba(37, 99, 235, 0.15) 0%,
      rgba(0, 0, 0, 0) 60%);
  z-index: 0;
  pointer-events: none;
}

.badge-custom {
  background-color: var(--input-bg);
  color: var(--color-primary);
  border: 1px solid var(--border-color);
  font-weight: 600;
  padding: 8px 16px;
}

.text-primary-gradient {
  background: linear-gradient(135deg, var(--color-primary), #a855f7);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.description-text {
  max-width: 600px;
  color: var(--text-muted);
}

/* =========================================
   STORY SECTION
   ========================================= */
.image-stack {
  position: relative;
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.img-box {
  border-radius: 20px;
  position: absolute;
}

.main-img {
  width: 300px;
  height: 350px;
  background: linear-gradient(135deg, var(--color-primary), #1e1b4b);
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  transform: rotate(-3deg);
  transition: transform 0.3s;
}

.decorative-box {
  width: 300px;
  height: 350px;
  background-color: var(--input-bg);
  border: 2px solid var(--border-color);
  z-index: 1;
  transform: rotate(3deg);
}

.image-stack:hover .main-img {
  transform: rotate(0deg) scale(1.02);
}

.ls-2 {
  letter-spacing: 2px;
  font-size: 0.85rem;
}

/* =========================================
   CARDS (Values & Team)
   ========================================= */
.section-alt {
  background-color: var(--input-bg);
}

.custom-card {
  background-color: var(--card-bg);
  border: 1px solid var(--border-color);
  border-radius: 16px;
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.custom-card:hover {
  transform: translateY(-5px);
  border-color: var(--color-primary);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
}

.card-title {
  color: var(--color-text);
}

.icon-box {
  width: 60px;
  height: 60px;
  background-color: var(--input-bg);
  color: var(--color-primary);
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
  font-size: 1.5rem;
  transition: 0.3s;
}

.custom-card:hover .icon-box {
  background-color: var(--color-primary);
  color: #fff;
}

/* =========================================
   STATS SECTION
   ========================================= */
.stats-section {
  background: linear-gradient(135deg, #1f2937, #111827);
  border-top: 1px solid var(--border-color);
  border-bottom: 1px solid var(--border-color);
}

.border-end-custom {
  border-right: 1px solid rgba(255, 255, 255, 0.1);
}

.border-end-custom:last-child {
  border-right: none;
}

/* =========================================
   TEAM SECTION
   ========================================= */
.avatar-ring {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  border: 2px solid;
  padding: 3px;
  margin: 0 auto;
  transition: 0.3s;
  overflow: hidden;
  position: relative;
}

.avatar-img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  display: block;
}

.avatar {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.25rem;
  font-weight: 700;
}

.role-badge {
  padding: 3px 10px;
  border-radius: 50px;
  font-size: 0.7rem;
  font-weight: 600;
}

.btn-icon-only {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--input-bg);
  color: var(--text-muted);
  border: none;
  transition: 0.2s;
}

.btn-icon-only:hover {
  background-color: var(--color-primary);
  color: white;
}

/* =========================================
   UPDATED CTA SECTION STYLES
   ========================================= */

/* The specific gradient from your Homepage */
.bg-gradient-primary {
  background: linear-gradient(135deg, #008377, #0aa2c0) !important;
}

/* Force title to white inside this card */
.title-text-white {
  color: #ffffff !important;
}

/* Custom text color for the button to match the background */
.text-teal {
  color: #008377 !important;
}

/* The decorative circle */
.cta-circle {
  position: absolute;
  top: -50px;
  right: -50px;
  width: 200px;
  height: 200px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  pointer-events: none;
  z-index: 0;
}

/* Card specific adjustments */
.cta-card {
  border: none !important;
  /* Remove the border from the old style */
}

/* Button Hover Effect */
.transition-transform {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.transition-transform:hover {
  transform: scale(1.05);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15);
}

/* =========================================
   ANIMATION & RESPONSIVE
   ========================================= */
.animate-fade-in {
  animation: fadeIn 0.6s ease-out forwards;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 768px) {
  .border-end-custom {
    border-right: none;
    margin-bottom: 20px;
  }

  .image-stack {
    height: 300px;
    margin-bottom: 40px;
  }
}
</style>
