<template>
  <footer class="modern-footer">
    <div class="container position-relative">
      <div class="row g-5 py-5">
        <div class="col-lg-4 col-md-6">
          <div class="brand-section">
            <div class="brand-logo mb-4">
              <div class="logo-icon border-custom">
                <i class="bi bi-mortarboard-fill text-primary"></i>
              </div>
              <h4 class="brand-name mb-0 title-text">ANT Training Center</h4>
            </div>

            <p class="brand-description text-muted-custom fs-5">
              {{ $t('footer.brand_desc') }}
            </p>

            <div class="social-links mt-4">
              <a v-for="social in socials" :key="social.label" :href="social.url" class="social-link" target="_blank"
                rel="noopener" :aria-label="social.label">
                <i :class="[social.icon, 'text-primary']"></i>
              </a>
            </div>
          </div>
        </div>

        <div class="col-lg-2 col-md-6">
          <div class="footer-section">
            <h6 class="footer-title title-text">{{ $t('footer.titles.quick_links') }}</h6>
            <ul class="footer-links">
              <li v-for="link in quickLinks" :key="link.key">
                <RouterLink :to="link.to" class="footer-link text-muted-custom lh-lg">
                  <i class="bi bi-chevron-right small"></i>
                  <span>{{ link.name }}</span>
                </RouterLink>
              </li>
            </ul>
          </div>
        </div>

        <div class="col-lg-2 col-md-6">
          <div class="footer-section">
            <h6 class="footer-title title-text">{{ $t('footer.titles.resources') }}</h6>
            <ul class="footer-links">
              <li v-for="item in resources" :key="item.key">
                <RouterLink :to="item.to" class="footer-link text-muted-custom lh-lg">
                  <i class="bi bi-chevron-right small"></i>
                  <span>{{ item.name }}</span>
                </RouterLink>
              </li>
            </ul>
          </div>
        </div>

        <div class="col-lg-4 col-md-6">
          <div class="footer-section">
            <h6 class="footer-title title-text">{{ $t('footer.titles.contact') }}</h6>

            <ul class="contact-list">
              <li v-for="contact in contactInfo" :key="contact.label" class="contact-item">
                <div class="contact-icon">
                  <i :class="[contact.icon, 'text-primary']"></i>
                </div>
                <div class="contact-details">
                  <div class="contact-label text-muted-custom small text-uppercase mb-1">
                    {{ contact.label }}
                  </div>
                  <a :href="contact.link" class="contact-value title-text fw-medium">
                    {{ contact.value }}
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div class="footer-bottom text-muted-custom border-top-custom">
        <div class="row align-items-center">
          <div class="col-md-6 text-center text-md-start mb-3 mb-md-0">
            <p class="copyright mb-0 small">
              {{ $t('footer.copyright', { year: year }) }}
            </p>
          </div>

          <div class="col-md-6 text-center text-md-end small">
            <RouterLink to="/privacy" class="text-muted-custom footer-link-inline">
              {{ $t('footer.links.privacy') }}
            </RouterLink>
            <span class="divider mx-2">|</span>
            <RouterLink to="/terms" class="text-muted-custom footer-link-inline">
              {{ $t('footer.links.terms') }}
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

const { t } = useI18n();
const year = new Date().getFullYear();

// Static Data (Icons/URLs don't need translation)
const socials = [
  { label: "Facebook", icon: "bi bi-facebook", url: "#" },
  { label: "Twitter", icon: "bi bi-twitter-x", url: "#" },
  { label: "LinkedIn", icon: "bi bi-linkedin", url: "#" },
  { label: "Instagram", icon: "bi bi-instagram", url: "#" },
];

// Computed Data for Translations
const quickLinks = computed(() => [
  { key: 'home', name: t('footer.links.home'), to: "/" },
  { key: 'practice', name: t('footer.links.practice'), to: "/typing" },
  { key: 'dashboard', name: t('footer.links.dashboard'), to: "/dashboard" },
  { key: 'contact', name: t('footer.links.contact'), to: "/contact-us" },
]);

const resources = computed(() => [
  { key: 'courses', name: t('footer.links.courses'), to: "/courses" },
  { key: 'blog', name: t('footer.links.blog'), to: "/blog" },
  { key: 'support', name: t('footer.links.support'), to: "/support" },
  { key: 'faq', name: t('footer.links.faq'), to: "/faq" },
]);

const contactInfo = computed(() => [
  {
    label: t('footer.contact.website'),
    icon: "bi bi-globe",
    value: "www.ant-training.com",
    link: "https://www.ant-training.com",
  },
  {
    label: t('footer.contact.email'),
    icon: "bi bi-envelope",
    value: "info@ant-training.com",
    link: "mailto:info@ant-training.com",
  },
  {
    label: t('footer.contact.phone'),
    icon: "bi bi-telephone",
    value: "+855 12 345 678",
    link: "tel:+85512345678",
  },
  {
    label: t('footer.contact.location'),
    icon: "bi bi-geo-alt",
    value: t('footer.contact.location_val'),
    link: "#",
  },
]);
</script>

<style scoped>
/* =====================
   THEME ADAPTATION
===================== */

.text-primary {
  color: var(--color-primary-light) !important;
}

.modern-footer {
  background-color: var(--color-bg);
  border-top: 1px solid var(--border-color);
  position: relative;
  overflow: hidden;
  transition: background-color 0.3s ease;
}

/* Typography Variables */
.title-text {
  color: var(--color-text);
}

.text-muted-custom {
  color: var(--text-muted);
}

/* Borders */
.border-custom {
  border: 1px solid var(--border-color);
}

.border-top-custom {
  border-top: 1px solid var(--border-color);
}

/* =====================
   BRAND
===================== */
.brand-logo {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.logo-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: var(--input-bg);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  box-shadow: var(--card-shadow);
}

.brand-name {
  font-weight: 700;
}

.brand-description {
  font-size: 0.95rem;
  line-height: 1.7;
}

/* =====================
   SOCIAL
===================== */
.social-links {
  display: flex;
  gap: 0.75rem;
}

.social-link {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: var(--input-bg);
  border: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  color: var(--color-primary);
}

.social-link:hover {
  background: var(--color-primary);
  border-color: var(--color-primary);
}

.social-link:hover i {
  color: white !important;
}

/* =====================
   SECTIONS
===================== */
.footer-title {
  font-size: 1.05rem;
  font-weight: 700;
  margin-bottom: 1.25rem;
  position: relative;
  padding-bottom: 10px;
}

.footer-title::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: 0;
  width: 40px;
  height: 3px;
  background: var(--color-primary);
  border-radius: 2px;
}

.footer-links {
  list-style: none;
  padding: 0;
}

.footer-link {
  display: flex;
  gap: 0.5rem;
  align-items: center;
  text-decoration: none;
  transition: 0.3s;
  padding: 4px 0;
}

.footer-link:hover {
  transform: translateX(5px);
  color: var(--color-primary);
}

/* =====================
   CONTACT
===================== */
.contact-list {
  list-style: none;
  padding: 0;
}

.contact-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 1.25rem;
}

.contact-icon {
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  border-radius: 10px;
  background: var(--input-bg);
  border: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  justify-content: center;
}

.contact-value {
  text-decoration: none;
  transition: color 0.2s;
  display: block;
}

.contact-value:hover {
  color: var(--color-primary);
}

/* =====================
   BOTTOM
===================== */
.footer-bottom {
  padding: 1.5rem 0;
  margin-top: 2rem;
}

.footer-link-inline {
  text-decoration: none;
  transition: color 0.2s;
}

.footer-link-inline:hover {
  color: var(--color-primary);
}

.divider {
  color: var(--border-color);
}
</style>