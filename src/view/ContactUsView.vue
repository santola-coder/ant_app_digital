<template>
    <div class="contact-page animate-fade-in">

        <section class="hero-section text-center position-relative">
            <div class="hero-bg-accent"></div>
            <div class="container position-relative z-1 py-5">
                <span class="badge badge-pill badge-custom mb-3">{{ $t('contact.badge') }}</span>
                <h1 class="display-4 fw-bold title-text">
                    {{ $t('contact.title') }} <span class="text-gradient-primary">{{ $t('contact.title_highlight')
                        }}</span>
                </h1>
                <p class="lead description-text mx-auto mt-3">
                    {{ $t('contact.description') }}
                </p>
            </div>
        </section>

        <section class="container mt-n5 position-relative z-2">
            <div class="row g-4 justify-content-center">
                <div class="col-md-4">
                    <div class="card custom-card h-100 border-0 p-4 text-center hover-border-primary">
                        <div class="icon-circle mx-auto mb-3">
                            <i class="bi bi-envelope-at-fill fs-3"></i>
                        </div>
                        <h5 class="fw-bold card-title">{{ $t('contact.email_title') }}</h5>
                        <p class="text-muted small">{{ $t('contact.email_desc') }}</p>
                        <a href="mailto:info@ant-training.com"
                            class="fw-bold text-primary-custom text-decoration-none">info@ant-training.com</a>
                    </div>
                </div>
                <div class="col-md-4">
                    <div class="card custom-card h-100 border-0 p-4 text-center hover-border-primary">
                        <div class="icon-circle mx-auto mb-3">
                            <i class="bi bi-geo-alt-fill fs-3"></i>
                        </div>
                        <h5 class="fw-bold card-title">{{ $t('contact.visit_title') }}</h5>
                        <p class="text-muted small">{{ $t('contact.visit_desc') }}</p>
                        <a href="#" class="fw-bold text-primary-custom text-decoration-none">{{ $t('contact.visit_addr')
                            }}</a>
                    </div>
                </div>
                <div class="col-md-4">
                    <div class="card custom-card h-100 border-0 p-4 text-center hover-border-primary">
                        <div class="icon-circle mx-auto mb-3">
                            <i class="bi bi-telephone-fill fs-3"></i>
                        </div>
                        <h5 class="fw-bold card-title">{{ $t('contact.call_title') }}</h5>
                        <p class="text-muted small">{{ $t('contact.call_desc') }}</p>
                        <a href="tel:+85512345678" class="fw-bold text-primary-custom text-decoration-none">+855 12 345
                            678</a>
                    </div>
                </div>
            </div>
        </section>

        <section class="py-5 my-4">
            <div class="container">
                <div class="row g-5">

                    <div class="col-lg-7">
                        <div class="card custom-card border-0 p-4 p-lg-5">
                            <div class="d-flex align-items-center mb-4">
                                <div
                                    class="icon-box-sm rounded-circle d-flex align-items-center justify-content-center me-3">
                                    <i class="bi bi-send-fill"></i>
                                </div>
                                <h3 class="fw-bold section-title mb-0">{{ $t('contact.form_title') }}</h3>
                            </div>

                            <form @submit.prevent="handleSubmit">
                                <div class="row g-3">
                                    <div class="col-md-6">
                                        <label class="form-label small fw-bold text-muted">{{ $t('contact.label_name')
                                            }}</label>
                                        <input v-model="form.name" type="text" class="form-control custom-input"
                                            :placeholder="$t('contact.ph_name')" required>
                                    </div>
                                    <div class="col-md-6">
                                        <label class="form-label small fw-bold text-muted">{{ $t('contact.label_email')
                                            }}</label>
                                        <input v-model="form.email" type="email" class="form-control custom-input"
                                            :placeholder="$t('contact.ph_email')" required>
                                    </div>
                                    <div class="col-12">
                                        <label class="form-label small fw-bold text-muted">{{ $t('contact.label_topic')
                                            }}</label>
                                        <select v-model="form.subject" class="form-select custom-input">
                                            <option value="" disabled>{{ $t('contact.opt_select') }}</option>
                                            <option>{{ $t('contact.opt_course') }}</option>
                                            <option>{{ $t('contact.opt_payment') }}</option>
                                            <option>{{ $t('contact.opt_tech') }}</option>
                                            <option>{{ $t('contact.opt_partner') }}</option>
                                        </select>
                                    </div>
                                    <div class="col-12">
                                        <label class="form-label small fw-bold text-muted">{{ $t('contact.label_msg')
                                            }}</label>
                                        <textarea v-model="form.message" class="form-control custom-input" rows="5"
                                            :placeholder="$t('contact.ph_msg')" required></textarea>
                                    </div>

                                    <div class="col-12 mt-4">
                                        <button type="submit"
                                            class="btn btn-primary-custom w-100 py-3 fw-bold shadow-sm"
                                            :disabled="loading">
                                            <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
                                            {{ loading ? $t('contact.btn_sending') : $t('contact.btn_submit') }}
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>

                    <div class="col-lg-5">
                        <div class="d-flex flex-column gap-4 h-100">

                            <div class="card custom-card border-0 p-2 h-100">
                                <div class="map-wrapper h-100 rounded-3 overflow-hidden position-relative border">
                                    <iframe
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62551.98971151817!2d104.88062535032598!3d11.569648937963326!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3109513dc76a6be3%3A0x9c010ee85ab525cb!2sPhnom%20Penh!5e0!3m2!1sen!2skh!4v1709228300000!5m2!1sen!2skh"
                                        width="100%" height="100%" style="border:0; min-height: 350px;"
                                        allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade">
                                    </iframe>
                                </div>
                            </div>

                            <div class="card custom-card border-0 p-4">
                                <h5 class="fw-bold card-title mb-3"><i
                                        class="bi bi-clock-history me-2 text-primary-custom"></i> {{
                                            $t('contact.work_hours') }}</h5>
                                <ul class="list-unstyled mb-0 text-muted small">
                                    <li
                                        class="d-flex justify-content-between py-2 border-bottom border-secondary-subtle">
                                        <span>{{ $t('contact.mon_fri') }}</span>
                                        <span class="fw-bold text-color">8:00 AM - 6:00 PM</span>
                                    </li>
                                    <li
                                        class="d-flex justify-content-between py-2 border-bottom border-secondary-subtle">
                                        <span>{{ $t('contact.sat') }}</span>
                                        <span class="fw-bold text-color">8:00 AM - 12:00 PM</span>
                                    </li>
                                    <li class="d-flex justify-content-between py-2 pt-3">
                                        <span>{{ $t('contact.sun') }}</span>
                                        <span class="badge bg-danger-subtle text-danger">{{ $t('contact.closed')
                                            }}</span>
                                    </li>
                                </ul>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </section>

        <section class="py-5 border-top-custom">
            <div class="container">
                <div class="text-center mb-5">
                    <h2 class="fw-bold section-title">{{ $t('contact.faq_title') }}</h2>
                    <p class="text-muted">{{ $t('contact.faq_subtitle') }}</p>
                </div>

                <div class="row justify-content-center">
                    <div class="col-lg-8">
                        <div class="accordion custom-accordion" id="faqAccordion">
                            <div v-for="(faq, index) in faqItems" :key="index"
                                class="accordion-item mb-3 border-0 shadow-sm rounded-3 overflow-hidden">
                                <h2 class="accordion-header">
                                    <button class="accordion-button fw-bold py-3 px-4"
                                        :class="{ 'collapsed': activeFaq !== index }" type="button"
                                        @click="toggleFaq(index)">
                                        {{ faq.question }}
                                    </button>
                                </h2>
                                <div class="accordion-collapse collapse" :class="{ 'show': activeFaq === index }">
                                    <div class="accordion-body text-muted px-4 pb-4 pt-0">
                                        {{ faq.answer }}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

    </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useToastNotification } from '@/utils/useToastNotification';
import { useI18n } from 'vue-i18n';

const { toastSuccess } = useToastNotification();
const { t } = useI18n();

const loading = ref(false);
const activeFaq = ref(0);

const form = ref({
    name: '',
    email: '',
    subject: '',
    message: ''
});

// Computed FAQ to allow language switching
const faqItems = computed(() => [
    { question: t('contact.faq_q1'), answer: t('contact.faq_a1') },
    { question: t('contact.faq_q2'), answer: t('contact.faq_a2') },
    { question: t('contact.faq_q3'), answer: t('contact.faq_a3') },
    { question: t('contact.faq_q4'), answer: t('contact.faq_a4') }
]);

const toggleFaq = (index) => {
    activeFaq.value = activeFaq.value === index ? -1 : index;
};

const handleSubmit = () => {
    loading.value = true;
    setTimeout(() => {
        loading.value = false;
        toastSuccess('Message Sent', 'We have received your inquiry.');
        form.value = { name: '', email: '', subject: '', message: '' };
    }, 1500);
};
</script>

<style scoped>
/* =========================================
   GLOBAL THEME & UTILITIES
   ========================================= */
.contact-page {
    background-color: var(--color-bg);
    color: var(--color-text);
    min-height: 100vh;
}

/* Force Primary Colors */
.text-primary-custom {
    color: var(--color-primary) !important;
}

.bg-primary-custom {
    background-color: var(--color-primary) !important;
}

.border-top-custom {
    border-top: 1px solid var(--border-color);
}

.text-muted {
    color: var(--input-placeholder) !important;
}

.text-color {
    color: var(--color-text);
}

.section-title {
    color: var(--color-text);
}

/* =========================================
   HERO
   ========================================= */
.hero-section {
    padding: 80px 0 100px;
    position: relative;
}

/* Dynamic Hero Background */
.hero-bg-accent {
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at center, var(--color-primary) 0%, transparent 70%);
    opacity: 0.08;
    pointer-events: none;
}

.badge-custom {
    background-color: var(--input-bg);
    color: var(--color-primary);
    border: 1px solid var(--border-color);
    font-weight: 600;
    padding: 8px 16px;
}

/* Gradient Text using Primary Variable */
.text-gradient-primary {
    background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary) 50%, #4f46e5 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    display: inline-block;
}

.description-text {
    max-width: 600px;
    color: var(--text-muted);
}

/* =========================================
   CARDS
   ========================================= */
.custom-card {
    background-color: var(--card-bg);
    border: 1px solid var(--border-color) !important;
    border-radius: 16px;
    transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
}

.hover-border-primary:hover {
    transform: translateY(-5px);
    border-color: var(--color-primary) !important;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
}

/* Icon Circle - Dynamic Primary */
.icon-circle {
    width: 60px;
    height: 60px;
    background-color: var(--input-bg);
    color: var(--color-primary);
    border: 1px solid var(--border-color);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: 0.3s;
}

.hover-border-primary:hover .icon-circle {
    background-color: var(--color-primary);
    color: #fff;
    border-color: var(--color-primary);
}

/* Small Icon Box */
.icon-box-sm {
    width: 40px;
    height: 40px;
    background-color: var(--input-bg);
    color: var(--color-primary);
}

/* =========================================
   FORM ELEMENTS
   ========================================= */
.custom-input {
    background-color: var(--input-bg);
    border: 1px solid var(--border-color);
    color: var(--color-text);
    padding: 12px 15px;
    border-radius: 10px;
}

.custom-input:focus {
    background-color: var(--card-bg);
    border-color: var(--color-primary);
    box-shadow: 0 0 0 3px rgba(var(--color-primary-rgb), 0.15);
    /* Fallback */
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-primary), transparent 85%);
    color: var(--color-text);
}

/* Button */
.btn-primary-custom {
    background-color: var(--color-primary);
    color: white;
    border: none;
    border-radius: 10px;
    transition: 0.2s;
}

.btn-primary-custom:hover {
    opacity: 0.9;
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.btn-primary-custom:disabled {
    opacity: 0.7;
    transform: none;
}

/* =========================================
   FAQ ACCORDION
   ========================================= */
.custom-accordion .accordion-item {
    background-color: var(--card-bg);
    border: 1px solid var(--border-color) !important;
}

.custom-accordion .accordion-button {
    background-color: var(--card-bg);
    color: var(--color-text);
    box-shadow: none;
}

.custom-accordion .accordion-button:not(.collapsed) {
    color: var(--color-primary);
    background-color: var(--input-bg);
    border-bottom: 1px solid var(--border-color);
}

.custom-accordion .accordion-button::after {
    filter: grayscale(100%);
    opacity: 0.5;
}

.custom-accordion .accordion-button:not(.collapsed)::after {
    filter: none;
}

/* =========================================
   ANIMATION
   ========================================= */
.animate-fade-in {
    animation: fadeIn 0.6s ease-out;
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
</style>