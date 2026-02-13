<template>
  <div class="landing-wrapper">
    <div class="position-relative overflow-hidden min-vh-100 d-flex align-items-center grid-overlay">
      <div class="position-absolute top-0 start-0 w-100 h-100 overflow-hidden" style="z-index: 0">
        <div class="gradient-blob-bottom"></div>
        <div class="gradient-blob-left"></div>
        <div class="gradient-blob-right"></div>
      </div>

      <div class="position-absolute top-0 start-0 w-100 h-100 pe-none" style="z-index: 1">
        <div v-for="(icon, index) in floatingIcons" :key="index" class="floating-icon position-absolute opacity-25"
          :style="{ left: icon.x, top: icon.y, animationDelay: `${icon.delay}s` }">
          <div :class="`${icon.color} rounded-4 p-3 shadow-sm`">
            <component :is="icon.component" class="icon-size text-white" />
          </div>
        </div>
      </div>

      <div class="container position-relative" style="z-index: 10">
        <div class="row justify-content-center">
          <div class="col-12 col-lg-10 col-xl-9 text-center">
            <div
              class="d-inline-flex align-items-center gap-2 bg-backdrop px-4 py-2 rounded-pill shadow-sm mb-4 border-custom">
              <svg class="text-primary" style="width: 1rem; height: 1rem" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2">
                <path d="M5 3l14 9-14 9V3zM19 12h0" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
              <span class="fw-medium small gradient-text">{{ $t('landing.welcome_badge') }}</span>
            </div>

            <h1 class="display-1 fw-bold mb-4 lh-sm title-text" data-aos="fade-up" data-aos-delay="100">
              {{ $t('landing.hero_title_prefix') }}
              <span class="gradient-text d-block mt-2">{{ $t('landing.hero_title_suffix') }}</span>
            </h1>

            <p class="fs-5 text-muted-custom mb-5 mx-auto" style="max-width: 42rem" data-aos="fade-up"
              data-aos-delay="200">
              {{ $t('landing.hero_desc') }}
            </p>

            <div class="d-flex flex-column flex-sm-row gap-3 justify-content-center" data-aos="fade-up"
              data-aos-delay="300">
              <button class="btn btn-gradient btn-lg px-5 py-3 fw-semibold rounded-4 shadow text-white"
                @click="router.push(`typing`)">
                {{ $t('landing.btn_start') }}
              </button>
              <button @click="router.push({ name: 'dashboard' })"
                class="btn btn-lg px-5 py-3 fw-semibold rounded-4 gradient-text btn-outline-primary-shine">
                {{ $t('landing.btn_dashboard') }}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="position-absolute bottom-0 start-50 translate-middle-x mb-5 pb-3" style="z-index: 10">
        <div class="scroll-indicator text-muted-custom">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 5v14M19 12l-7 7-7-7" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </div>
      </div>
    </div>

    <section class="py-6 position-relative overflow-hidden section-bg border-top-custom border-bottom-custom">
      <div class="bg-decoration"></div>

      <div class="container position-relative z-2">
        <div class="text-center mb-5 pb-4">
          <h2 class="display-5 fw-bold title-text mb-3">{{ $t('landing.stats_title') }}</h2>
          <p class="text-muted-custom fs-5 mx-auto" style="max-width: 600px">
            {{ $t('landing.stats_desc') }}
          </p>
        </div>

        <div class="row g-5">
          <div v-for="(stat, index) in quickStats" :key="index"
            class="col-12 col-md-6 col-lg-3 text-center feature-item group cursor-pointer"
            @click="router.push({ name: stat.route })">
            <div class="icon-stage mb-4">
              <div class="glow-blob" :class="stat.theme"></div>
              <div class="icon-floater">
                <component :is="stat.component" class="icon-svg" :class="stat.theme + '-text'" />
              </div>
            </div>

            <h3 class="h5 fw-bold title-text mb-2">{{ stat.title }}</h3>
            <p class="text-muted-custom small mb-0 lh-base px-xl-2">
              {{ stat.desc }}
            </p>

            <div class="hover-line mt-3 mx-auto" :class="stat.theme + '-bg'"></div>
          </div>
        </div>
      </div>
    </section>

    <section class="py-6">
      <div class="container">
        <div class="text-center mb-5" data-aos="fade-up">
          <span class="badge bg-info bg-opacity-10 px-4 py-2 text-info rounded-3 mb-3 fs-5 fw-medium">
            {{ $t('landing.demo_badge') }}
          </span>
          <h2 class="display-5 fw-bold mb-3 title-text">
            {{ $t('landing.demo_title') }}
          </h2>
          <p class="fs-5 text-muted-custom mx-auto" style="max-width: 600px">
            {{ $t('landing.demo_desc') }}
          </p>
        </div>

        <div class="row justify-content-center">
          <div class="col-12 col-lg-10 col-xl-8" data-aos="fade-up" data-aos-delay="200">
            <div class="card shadow-lg rounded-4">
              <div class="typing-demo-container">
                <div class="p-4 rounded-3 font-monospace fs-4 bg-backdrop border-custom position-relative">
                  <div class="text-center mb-3">
                    <span class="fw-bold" style="color: var(--color-primary)">{{ demoTime }}s</span>
                  </div>

                  <div class="typing-wrapper position-relative text-start mx-auto" style="max-width: 800px;">
                    <span v-for="(char, index) in demoText" :key="index" :class="{
                      'text-done': index < demoTypedChars,
                      'text-future': index >= demoTypedChars
                    }">{{ char }}</span>

                    <span class="custom-caret" :style="caretPositionStyle"></span>
                  </div>

                  <div class="text-center mt-4">
                    <button @click="resetDemo" class="btn-restart small">
                      <i class="bi bi-arrow-counterclockwise"></i> restart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="py-6 section-bg border-top-custom border-bottom-custom">
      <div class="container">
        <div class="text-center mb-5" data-aos="fade-up">
          <span class="badge bg-info bg-opacity-10 px-4 py-2 text-info rounded-3 mb-3 fs-5 fw-medium">
            {{ $t('landing.modes_badge') }}
          </span>
          <h1 class="display-5 fw-medium mb-3 title-text">{{ $t('landing.modes_title') }}</h1>
          <p class="fs-5 text-muted-custom mx-auto" style="max-width: 600px">
            {{ $t('landing.modes_desc') }}
          </p>
        </div>

        <div class="row g-4">
          <div v-for="(mode, index) in testModes" :key="index" class="col-md-6 col-lg-3" data-aos="fade-up"
            :data-aos-delay="index * 100">
            <div class="card card-custom h-100 hover-lift">
              <div class="card-body p-4">
                <div
                  :class="`rounded-3 ${mode.bgColor} bg-opacity-10 p-3 d-inline-flex align-items-center justify-content-center mb-3`"
                  style="width: 3.5rem; height: 3.5rem">
                  <component :is="mode.icon" :class="`${mode.textColor}`" />
                </div>
                <h3 class="h5 fw-bold mb-2 title-text">{{ mode.title }}</h3>
                <p class="text-muted-custom small mb-3">{{ mode.desc }}</p>
                <div class="d-flex gap-2 flex-wrap">
                  <span v-for="(badge, i) in mode.badges" :key="i"
                    class="badge bg-backdrop border-custom text-muted-custom px-3 py-2 rounded-pill">
                    {{ badge }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="py-6">
      <div class="container">
        <div class="row align-items-center g-3">
          <h1 class="text-center title-text">{{ $t('landing.cv_title') }}</h1>
          <p class="text-center fs-5 mb-4 text-muted-custom">
            {{ $t('landing.cv_subtitle') }}
          </p>
          <div class="col-lg-6 order-lg-1" data-aos="fade-right">
            <span class="badge bg-info bg-opacity-25 text-info px-3 py-3 rounded-3 mb-3">{{ $t('landing.cv_badge')
            }}</span>
            <h2 class="display-5 fw-bold mb-4 title-text">
              {{ $t('landing.cv_main_title') }}
            </h2>
            <p class="fs-5 text-muted-custom mb-5">
              {{ $t('landing.cv_main_desc') }}
            </p>

            <div class="row g-4 mb-5">
              <div v-for="(feature, index) in cvFeatures" :key="index" class="col-12">
                <div class="d-flex gap-3">
                  <div
                    :class="`flex-shrink-0 ${feature.bgColor} bg-opacity-10 rounded-3 p-3 d-flex align-items-center justify-content-center`"
                    style="width: 3.5rem; height: 3.5rem">
                    <component :is="feature.icon" :class="`${feature.textColor}`"
                      style="width: 1.25rem; height: 1.25rem" />
                  </div>
                  <div>
                    <h4 class="h5 fw-bold mb-1 title-text">
                      {{ feature.title }}
                    </h4>
                    <p class="text-muted-custom fs-6 mb-0">
                      {{ feature.desc }}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <button class="btn btn-outline-primary-shine btn-lg px-5 py-3 fw-semibold rounded-4"
              @click="router.push({ name: 'cv.generate' })">
              {{ $t('landing.cv_btn') }}
            </button>
          </div>

          <div class="col-lg-6 order-lg-2" data-aos="fade-left">
            <div class="position-relative">
              <div class="card card-custom rounded-4 shadow-sm p-4 cv-mockup" style="transform: rotate(2deg)">
                <div class="bg-gradient rounded-3 text-white p-4 mb-3">
                  <h3 class="h5 fw-bold mb-1 title-text">John Doe</h3>
                  <p class="small mb-0 opacity-75 text-muted-custom">{{ $t('landing.mockup.role') }}</p>
                </div>

                <div class="mb-3">
                  <div class="small text-muted-custom mb-2 fw-semibold text-uppercase">
                    {{ $t('landing.mockup.profile') }}
                  </div>
                  <div class="bg-backdrop rounded-2 p-3">
                    <div class="bg-secondary bg-opacity-25 rounded-1 mb-2" style="height: 6px"></div>
                    <div class="bg-secondary bg-opacity-25 rounded-1 mb-2" style="height: 6px; width: 90%"></div>
                    <div class="bg-secondary bg-opacity-25 rounded-1" style="height: 6px; width: 75%"></div>
                  </div>
                </div>

                <div class="mb-3">
                  <div class="small text-muted-custom mb-2 fw-semibold text-uppercase">
                    {{ $t('landing.mockup.experience') }}
                  </div>
                  <div class="bg-backdrop rounded-2 p-3 mb-2">
                    <div class="bg-secondary bg-opacity-25 rounded-1 mb-2" style="height: 6px; width: 80%"></div>
                    <div class="bg-secondary bg-opacity-25 rounded-1" style="height: 6px; width: 60%"></div>
                  </div>
                  <div class="bg-backdrop rounded-2 p-3">
                    <div class="bg-secondary bg-opacity-25 rounded-1 mb-2" style="height: 6px; width: 75%"></div>
                    <div class="bg-secondary bg-opacity-25 rounded-1" style="height: 6px; width: 55%"></div>
                  </div>
                </div>

                <div>
                  <div class="small text-muted-custom mb-2 fw-semibold text-uppercase">
                    {{ $t('landing.mockup.skills') }}
                  </div>
                  <div class="d-flex gap-2 flex-wrap">
                    <span class="badge bg-primary bg-opacity-10 text-primary rounded-pill px-3 py-2">JavaScript</span>
                    <span class="badge bg-success bg-opacity-10 text-success rounded-pill px-3 py-2">Vue.js</span>
                    <span class="badge bg-info bg-opacity-10 text-info rounded-pill px-3 py-2">Node.js</span>
                    <span class="badge bg-warning bg-opacity-10 text-warning rounded-pill px-3 py-2">Python</span>
                  </div>
                </div>

                <div class="position-absolute bg-success bg-opacity-25 text-success px-4 py-2 rounded-3 shadow-sm"
                  style="top: -1rem; right: -1rem">
                  <small class="fw-semibold">✓ {{ $t('landing.mockup.pro_badge') }}</small>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="row g-4 mt-5" data-aos="fade-up">
          <div v-for="(stat, index) in cvStats" :key="index" class="col-md-4">
            <div class="card card-custom border-0 shadow-sm rounded-4">
              <div class="card-body text-center p-4">
                <h3 class="display-4 fw-bold gradient-text mb-2">{{ stat.value }}</h3>
                <p class="text-muted-custom small mb-0">{{ stat.label }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="py-6 section-bg border-top-custom">
      <div class="container">
        <div class="text-center mb-5" data-aos="fade-up">
          <span class="badge bg-primary bg-opacity-10 text-primary px-3 py-2 rounded-pill mb-3">{{
            $t('landing.steps_badge') }}</span>
          <h2 class="display-5 fw-bold mb-3 title-text">{{ $t('landing.steps_title') }}</h2>
          <p class="fs-6 text-muted-custom mx-auto" style="max-width: 600px">
            {{ $t('landing.steps_desc') }}
          </p>
        </div>

        <div class="row g-4">
          <div v-for="(step, index) in howItWorks" :key="index" class="col-md-6 col-lg-3" data-aos="fade-up"
            :data-aos-delay="index * 100">
            <div class="card card-custom border-0 shadow-sm rounded-4 h-100 hover-lift"
              :style="{ '--border-color': '#22c55e' }">
              <div class="card-body text-center p-4">
                <div
                  :class="`rounded-circle ${step.bgColor} bg-opacity-10 d-inline-flex align-items-center justify-content-center mb-4`"
                  style="width: 4rem; height: 4rem">
                  <span :class="`fs-3 fw-bold ${step.textColor}`">{{ step.num }}</span>
                </div>
                <h3 class="h5 fw-bold mb-2 title-text">{{ step.title }}</h3>
                <p class="text-muted-custom small mb-0">{{ step.desc }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="py-6 py-section text-center">
      <div class="container">
        <div class="cta-card bg-gradient-primary text-white p-5 rounded-5 shadow-lg position-relative overflow-hidden">
          <div class="position-relative z-2">
            <h2 class="display-5 fw-bold mb-4">{{ $t('landing.cta_title') }}</h2>
            <p class="mb-5 opacity-75 fs-5">{{ $t('landing.cta_desc') }}</p>
            <button class="btn btn-light btn-lg px-5 rounded-pill fw-bold btn-get-start"
              @click="router.push('/typing')">
              {{ $t('landing.cta_btn') }}
            </button>
          </div>
          <div class="cta-circle"></div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
// 1. Import I18n and Computed
import { ref, onMounted, onUnmounted, h, computed } from "vue";
import { useRouter } from "vue-router";
import { useI18n } from 'vue-i18n';

const router = useRouter();
const { t } = useI18n(); // 2. Init t function

/* ---------------- ICONS (Unchanged) ---------------- */
const KeyboardIcon = () => h("svg", { class: "icon-size", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2 }, [h("rect", { x: 2, y: 4, width: 20, height: 16, rx: 2 }), h("path", { d: "M6 8h.01M10 8h.01M14 8h.01M18 8h.01M7 16h10" })]);
const TrendingUpIcon = () => h("svg", { class: "icon-size", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2 }, [h("polyline", { points: "23 6 13.5 15.5 8.5 10.5 1 18" }), h("polyline", { points: "17 6 23 6 23 12" })]);
const FileTextIcon = () => h("svg", { class: "icon-size", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2 }, [h("path", { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }), h("line", { x1: 16, y1: 13, x2: 8, y2: 13 })]);
const AwardIcon = () => h("svg", { class: "icon-size", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2 }, [h("circle", { cx: 12, cy: 8, r: 6 }), h("path", { d: "M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" })]);
const TargetIcon = () => h("svg", { class: "icon-size", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2 }, [h("circle", { cx: 12, cy: 12, r: 10 }), h("circle", { cx: 12, cy: 12, r: 6 }), h("circle", { cx: 12, cy: 12, r: 2 })]);
const ZapIcon = () => h("svg", { class: "icon-size", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2 }, [h("polygon", { points: "13 2 3 14 12 14 11 22 21 10 12 10 13 2" })]);
const CodeIcon = () => h("svg", { class: "icon-size", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2 }, [h("polyline", { points: "16 18 22 12 16 6" }), h("polyline", { points: "8 6 2 12 8 18" })]);
const DatabaseIcon = () => h("svg", { class: "icon-size", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2 }, [h("ellipse", { cx: 12, cy: 5, rx: 9, ry: 3 }), h("path", { d: "M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5" })]);
const ClockIcon = () => h("svg", { class: "icon-size", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2 }, [h("circle", { cx: 12, cy: 12, r: 10 }), h("polyline", { points: "12 6 12 12 16 14" })]);
const SparklesIcon = () => h("svg", { class: "icon-size", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2 }, [h("path", { d: "M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z" }), h("path", { d: "M19 12l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3z" })]);
const CheckCircleIcon = () => h("svg", { class: "icon-size", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2 }, [h("path", { d: "M22 11.08V12a10 10 0 1 1-5.93-9.14" }), h("polyline", { points: "22 4 12 14.01 9 11.01" })]);
const DownloadIcon = () => h("svg", { class: "icon-size", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2 }, [h("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }), h("polyline", { points: "7 10 12 15 17 10" }), h("line", { x1: 12, y1: 15, x2: 12, y2: 3 })]);
const PaletteIcon = () => h("svg", { class: "icon-size", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2 }, [h("path", { d: "M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" })]);
const WheelIcon = () => h("svg", { class: "icon-size", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2 }, [h("circle", { cx: 12, cy: 12, r: 10 }), h("path", { d: "M12 2v10l8.66 5" }), h("path", { d: "M12 12 3.34 17" })]);

const floatingIcons = [
  { component: KeyboardIcon, x: "8%", y: "20%", color: "bg-primary", delay: 0 },
  { component: TrendingUpIcon, x: "85%", y: "15%", color: "bg-success", delay: 1 },
  { component: FileTextIcon, x: "12%", y: "65%", color: "bg-info", delay: 2 },
  { component: AwardIcon, x: "88%", y: "70%", color: "bg-warning", delay: 1.5 },
  { component: TargetIcon, x: "5%", y: "45%", color: "bg-purple", delay: 0.5 },
  { component: ZapIcon, x: "90%", y: "40%", color: "bg-danger", delay: 2.5 },
  { component: CodeIcon, x: "20%", y: "32%", color: "bg-dark", delay: 1.2 },
  { component: DatabaseIcon, x: "78%", y: "28%", color: "bg-primary", delay: 0.8 },
];

// 3. Computed Arrays for Reactivity
const quickStats = computed(() => [
  { component: KeyboardIcon, title: t('landing.stats.typing_title'), desc: t('landing.stats.typing_desc'), theme: "theme-blue", route: "typing" },
  { component: WheelIcon, title: t('landing.stats.wheel_title'), desc: t('landing.stats.wheel_desc'), theme: "theme-purple", route: "lucky.wheel" },
  { component: PaletteIcon, title: t('landing.stats.color_title'), desc: t('landing.stats.color_desc'), theme: "theme-orange", route: "color.generator" },
  { component: FileTextIcon, title: t('landing.stats.cv_title'), desc: t('landing.stats.cv_desc'), theme: "theme-green", route: "cv.generate" },
]);

const testModes = computed(() => [
  { icon: ClockIcon, title: t('landing.modes.time_title'), desc: t('landing.modes.time_desc'), badges: ["15s", "30s", "60s", "120s"], bgColor: "bg-primary", textColor: "text-primary" },
  { icon: FileTextIcon, title: t('landing.modes.word_title'), desc: t('landing.modes.word_desc'), badges: ["10", "25", "50", "100"], bgColor: "bg-success", textColor: "text-success" },
  { icon: SparklesIcon, title: t('landing.modes.quote_title'), desc: t('landing.modes.quote_desc'), badges: ["Short", "Medium", "Long"], bgColor: "bg-warning", textColor: "text-warning" },
  { icon: CodeIcon, title: t('landing.modes.custom_title'), desc: t('landing.modes.custom_desc'), badges: ["Upload", "Paste", "Edit"], bgColor: "bg-info", textColor: "text-info" },
]);

const cvFeatures = computed(() => [
  { icon: FileTextIcon, title: t('landing.cv_features.templates_title'), desc: t('landing.cv_features.templates_desc'), bgColor: "bg-primary", textColor: "text-primary" },
  { icon: SparklesIcon, title: t('landing.cv_features.custom_title'), desc: t('landing.cv_features.custom_desc'), bgColor: "bg-success", textColor: "text-success" },
  { icon: DownloadIcon, title: t('landing.cv_features.export_title'), desc: t('landing.cv_features.export_desc'), bgColor: "bg-warning", textColor: "text-warning" },
  { icon: CheckCircleIcon, title: t('landing.cv_features.ats_title'), desc: t('landing.cv_features.ats_desc'), bgColor: "bg-info", textColor: "text-info" },
]);

const cvStats = computed(() => [
  { value: "10+", label: t('landing.cv_stats.templates'), color: "" },
  { value: "5 Min", label: t('landing.cv_stats.time'), color: "" },
  { value: "100%", label: t('landing.cv_stats.free'), color: "" },
]);

const howItWorks = computed(() => [
  { num: "1", title: t('landing.steps.1_title'), desc: t('landing.steps.1_desc'), bgColor: "bg-primary", textColor: "text-primary" },
  { num: "2", title: t('landing.steps.2_title'), desc: t('landing.steps.2_desc'), bgColor: "bg-success", textColor: "text-success" },
  { num: "3", title: t('landing.steps.3_title'), desc: t('landing.steps.3_desc'), bgColor: "bg-warning", textColor: "text-warning" },
  { num: "4", title: t('landing.steps.4_title'), desc: t('landing.steps.4_desc'), bgColor: "bg-info", textColor: "text-info" },
]);

/* ---------------- TYPING DEMO ---------------- */
const demoText = "Focus on typing practice for better coding.";
const demoTypedChars = ref(0);
const demoWpm = ref(0);
const demoTime = ref(60);

let demoInterval;
let typingInterval;

const caretPositionStyle = computed(() => {
  return {
    left: `${demoTypedChars.value}ch`
  };
});

onMounted(() => {
  startDemo();
});

function startDemo() {
  resetIntervals();

  demoInterval = setInterval(() => {
    if (demoTime.value > 0) {
      demoTime.value--;
    } else {
      resetDemo();
    }
  }, 1000);

  typingInterval = setInterval(() => {
    if (demoTypedChars.value < demoText.length) {
      demoTypedChars.value++;

      // Basic WPM calculation during countdown
      const elapsed = 60 - demoTime.value;
      if (elapsed > 0) {
        demoWpm.value = Math.floor((demoTypedChars.value / 5) / (elapsed / 60));
      }
    } else {
      // Pause at the end before restarting
      clearInterval(typingInterval);
      setTimeout(resetDemo, 2000);
    }
  }, 200);
}

function resetDemo() {
  demoTypedChars.value = 0;
  demoTime.value = 60;
  demoWpm.value = 0;
  startDemo();
}

function resetIntervals() {
  clearInterval(demoInterval);
  clearInterval(typingInterval);
}

onUnmounted(resetIntervals);
</script>

<style scoped>
.typing-wrapper {
  line-height: 1.6;
  letter-spacing: 0;
  font-size: 2rem;
  white-space: pre-wrap;
  display: inline-block;
}

.text-done {
  color: var(--color-text);
  transition: color 0.1s;
}

.text-future {
  color: var(--text-muted);
  opacity: 0.4;
}

/* The Cursor Styling */
.custom-caret {
  position: absolute;
  top: 0.2em;
  width: 2px;
  height: 1.2em;
  background-color: var(--color-primary);
  transition: left 0.1s linear;
  animation: blink 1s infinite;
}

@keyframes blink {

  0%,
  100% {
    opacity: 1;
  }

  50% {
    opacity: 0;
  }
}

.btn-restart {
  background: none;
  border: none;
  color: var(--text-muted);
  cursor: pointer;
}

/* =========================================
   1. GLOBAL THEME MAPPING
   ========================================= */

.row>div:nth-child(1) .card-custom {
  border-left: 6px solid #22c55e;
}

.row>div:nth-child(2) .card-custom {
  border-left: 6px solid #3b82f6;
}

.row>div:nth-child(3) .card-custom {
  border-left: 6px solid #a855f7;
}

.row>div:nth-child(4) .card-custom {
  border-left: 6px solid #ff6900;
}


.landing-wrapper {
  background-color: var(--color-bg) !important;
  color: var(--color-text);
  transition:
    background-color 0.3s ease,
    color 0.3s ease;
  min-height: 100vh;
}

/* Card Theming */
.card-custom {
  background-color: var(--card-bg);
  box-shadow: var(--card-shadow) !important;
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

/* Section Backgrounds (Alternate) */
.section-bg {
  background-color: var(--table-hover);
  /* Using hover color as a slightly different shade */
}

/* Typography Colors */
.title-text {
  color: var(--color-text);
}

.text-muted-custom {
  color: var(--text-muted);
}

/* Borders */
.border-custom {
  border: 1px solid var(--border-color) !important;
}

.border-top-custom {
  border-top: 1px solid var(--border-color) !important;
}

.border-bottom-custom {
  border-bottom: 1px solid var(--border-color) !important;
}

/* Backdrop Element (Glass effect adaptation) */
.bg-backdrop {
  background-color: var(--input-bg);
  border: 1px solid var(--border-color);
}

/* =========================================
   2. CUSTOM UTILITIES
   ========================================= */
.py-6 {
  padding-top: 5rem !important;
  padding-bottom: 5rem !important;
}

.icon-size {
  width: 1.5rem;
  height: 1.5rem;
}

/* Gradient text */
.gradient-text {
  background: linear-gradient(90deg, #008377 0%, #0aa2c0 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Gradient button */
.btn-gradient {
  background: linear-gradient(90deg, #008377 0%, #0aa2c0 100%);
  border: none;
  color: white;
  transition: all 0.3s ease;
}

.btn-gradient:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(0, 131, 119, 0.3);
  color: white;
}

/* Gradient background */
.bg-gradient {
  background: linear-gradient(135deg, #008377 0%, #0aa2c0 100%);
}

/* Outline button with shine effect */
.btn-outline-primary-shine {
  position: relative;
  border: 2px solid #008377;
  background: transparent;
  overflow: hidden;
  transition: all 0.3s ease;
  color: var(--color-text);
  /* Adapted for themes */
}

.btn-outline-primary-shine:hover {
  background: linear-gradient(90deg, #008377 0%, #0aa2c0 100%);
  border-color: transparent;
  box-shadow: 0 10px 30px rgba(0, 131, 119, 0.3);
  transform: translateY(-2px);
  color: white;
}

.btn-get-start {
  color: var(--color-primary);
}

/* Card hover effects */
.hover-lift {
  transition: all 0.3s ease;
}

.hover-lift:hover {
  transform: translateY(-8px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1) !important;
}

/* Cursor blink animation */
.cursor-blink {
  display: inline-block;
  width: 2px;
  height: 1.5rem;
  background: linear-gradient(90deg, #008377, #0aa2c0);
  margin-left: 2px;
  animation: blink 1s infinite;
}

@keyframes blink {

  0%,
  49% {
    opacity: 1;
  }

  50%,
  100% {
    opacity: 0;
  }
}

/* Scroll indicator */
.scroll-indicator {
  animation: bounce 5s infinite;
}

@keyframes bounce {

  0%,
  20%,
  50%,
  80%,
  100% {
    transform: translateY(0);
  }

  40% {
    transform: translateY(-10px);
  }

  60% {
    transform: translateY(-5px);
  }
}

/* Floating icons */
.floating-icon {
  animation: float 8s ease-in-out infinite;
}

@keyframes float {

  0%,
  100% {
    transform: translateY(0px) rotate(0deg);
  }

  50% {
    transform: translateY(-40px) rotate(5deg);
  }
}

/* CV Mockup hover */
.cv-mockup {
  transition: transform 0.5s ease;
}

.cv-mockup:hover {
  transform: rotate(-2deg) scale(1.02) !important;
}

/* Gradient blobs */
.gradient-blob-bottom {
  position: absolute;
  width: 100%;
  height: 24rem;
  bottom: -8rem;
  background: linear-gradient(120deg,
      rgba(59, 178, 246, 0.1) 0%,
      rgba(24, 190, 176, 0.4) 100%);
  filter: blur(80px);
  animation: blob-bottom 15s ease-in-out infinite;
}

.gradient-blob-left {
  position: absolute;
  width: 24rem;
  height: 24rem;
  top: 5rem;
  left: -8rem;
  border-radius: 50%;
  background: radial-gradient(circle,
      rgba(55, 180, 214, 0.584) 0%,
      transparent 100%);
  filter: blur(50px);
  animation: blob-left 12s ease-in-out infinite;
}

.gradient-blob-right {
  position: absolute;
  width: 24rem;
  height: 24rem;
  top: 8rem;
  right: -8rem;
  border-radius: 50%;
  background: radial-gradient(circle,
      rgba(33, 240, 171, 0.9) 0%,
      transparent 70%);
  filter: blur(60px);
  animation: blob-right 10s ease-in-out infinite;
}

/* CTA */
.bg-gradient-primary {
  background: linear-gradient(135deg, #008377, #0aa2c0);
}

.cta-circle {
  position: absolute;
  top: -50px;
  right: -50px;
  width: 200px;
  height: 200px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
}


@keyframes blob-bottom {

  0%,
  100% {
    transform: translateX(0%) scale(1);
  }

  50% {
    transform: translateX(10%) scale(1.1);
  }
}

@keyframes blob-left {

  0%,
  100% {
    transform: translate(0%, 0%) scale(1);
  }

  33% {
    transform: translate(10%, -10%) scale(1.1);
  }

  66% {
    transform: translate(-5%, 5%) scale(0.9);
  }
}

@keyframes blob-right {

  0%,
  100% {
    transform: translate(0%, 0%) scale(1);
  }

  33% {
    transform: translate(-10%, 10%) scale(0.9);
  }

  66% {
    transform: translate(5%, -5%) scale(1.1);
  }
}

/* Purple color */
.bg-purple {
  background-color: #9333ea !important;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .py-6 {
    padding-top: 3rem !important;
    padding-bottom: 3rem !important;
  }

  .display-1 {
    font-size: 3rem;
  }

  .display-5 {
    font-size: 2rem;
  }
}

/* New Theme Classes for Floating Style */
.feature-item {
  transition: transform 0.3s ease;
  padding: 1rem;
  color: var(--color-text);
}

.icon-stage {
  position: relative;
  width: 80px;
  height: 80px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
}

.icon-svg {
  width: 42px;
  height: 42px;
  position: relative;
  z-index: 2;
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  color: var(--color-text);
}

.glow-blob {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 100%;
  height: 100%;
  border-radius: 50%;
  opacity: 0.15;
  filter: blur(10px);
  transition: all 0.3s ease;
}

[data-theme="dark"] .glow-blob {
  opacity: 0.25;
}

.feature-item:hover .icon-svg {
  transform: scale(1.2) rotate(-5deg);
}

.feature-item:hover .glow-blob {
  width: 120%;
  height: 120%;
  opacity: 0.3;
  filter: blur(15px);
}

.hover-line {
  width: 0;
  height: 3px;
  border-radius: 2px;
  transition: width 0.3s ease;
  opacity: 0.8;
  background-color: var(--color-primary);
}

.feature-item:hover .hover-line {
  width: 40px;
}

.theme-blue {
  background: var(--blue);
}

.theme-blue-text {
  color: var(--blue);
}

.theme-blue-bg {
  background-color: var(--blue);
}

.theme-purple {
  background: var(--purple);
}

.theme-purple-text {
  color: var(--purple);
}

.theme-purple-bg {
  background-color: var(--purple);
}

.theme-orange {
  background: var(--orange);
}

.theme-orange-text {
  color: var(--orange);
}

.theme-orange-bg {
  background-color: var(--orange);
}

.theme-green {
  background: var(--green);
}

.theme-green-text {
  color: var(--green);
}

.theme-green-bg {
  background-color: var(--green);
}

.bg-decoration {
  position: absolute;
  top: -50%;
  right: -20%;
  width: 800px;
  height: 800px;
  background: radial-gradient(circle, var(--color-primary) 0%, transparent 70%);
  opacity: 0.05;
  z-index: 0;
  pointer-events: none;
}

.cursor-pointer {
  cursor: pointer;
}

.feature-item:active {
  transform: scale(0.98);
}
</style>