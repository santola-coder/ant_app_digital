<template>
  <nav class="navbar navbar-expand-lg navbar-custom" :class="[
    isHomePage ? 'fixed-top' : 'sticky-top navbar-solid',
    { 'navbar-scrolled': isScrolled }
  ]">
    <div class="container">

      <div @click="navBrand" class="navbar-brand d-flex align-items-center gap-2"
        style="cursor: pointer; z-index: 1060;">
        <div class="logo-box"><span>A</span></div>
        <span class="fw-bold title-text">ANT</span>
      </div>

      <button class="navbar-toggler border-0 p-0" type="button" @click.stop="toggleMenu" style="z-index: 1060;">
        <div class="hamburger" :class="{ 'is-active': isMenuOpen }">
          <span class="line"></span><span class="line"></span><span class="line"></span>
        </div>
      </button>

      <div class="collapse navbar-collapse" :class="{ 'show': isMenuOpen }">

        <ul class="navbar-nav mx-auto mb-2 mb-lg-0 align-items-lg-center gap-1">
          <li class="nav-item">
            <RouterLink class="nav-link custom-nav-link" :to="{ name: 'home' }" @click="closeAll">
              <i class="bi bi-house-door me-2"></i>{{ $t('header.home') }}
            </RouterLink>
          </li>

          <li class="nav-item dropdown hover-trigger" ref="typingDropdownRef" @mouseenter="onMouseEnter('typing')"
            @mouseleave="onMouseLeave">

            <a class="nav-link custom-nav-link"
              :class="{ 'active-parent': isParentActive(['/dashboard', '/typing']), 'show': openDropdown === 'typing' }"
              href="#" @click.prevent="toggleDropdown('typing')">

              <div
                class="d-flex align-items-center w-100 justify-content-center justify-content-lg-start position-relative">
                <span><i class="bi bi-keyboard me-2"></i>{{ $t('header.typing') }}</span>
                <i class="bi bi-chevron-down transition-icon ms-2 d-none d-lg-block"
                  :class="{ 'rotate-180': openDropdown === 'typing' }"></i>
                <i class="bi bi-chevron-down transition-icon position-absolute end-0 me-1 d-lg-none"
                  :class="{ 'rotate-180': openDropdown === 'typing' }"></i>
              </div>
            </a>

            <ul class="dropdown-menu custom-dropdown" :class="{ 'show': openDropdown === 'typing' }">
              <li>
                <RouterLink class="dropdown-item custom-item" to="/dashboard" @click="closeAll">
                  <i class="bi bi-speedometer2 me-2"></i>{{ $t('header.dashboard') }}
                </RouterLink>
              </li>
              <li>
                <RouterLink class="dropdown-item custom-item" to="/typing" @click="closeAll">
                  <i class="bi bi-keyboard me-2"></i>{{ $t('header.practice') }}
                </RouterLink>
              </li>
            </ul>
          </li>

          <li class="nav-item">
            <RouterLink class="nav-link custom-nav-link" to="/cv-generate" @click="closeAll">
              <i class="bi bi-file-earmark-person me-2"></i>{{ $t('header.cv_gen') }}
            </RouterLink>
          </li>

          <li class="nav-item">
            <RouterLink class="nav-link custom-nav-link" to="/color-generate" @click="closeAll">
              <i class="bi bi-palette me-2"></i>{{ $t('header.color_gen') }}
            </RouterLink>
          </li>

          <li class="nav-item">
            <RouterLink class="nav-link custom-nav-link" to="/spin" @click="closeAll">
              <i class="bi bi-disc me-2"></i>{{ $t('header.spin') }}
            </RouterLink>
          </li>

          <li class="nav-item">
            <RouterLink class="nav-link custom-nav-link" to="/about-us" @click="closeAll">
              <i class="bi bi-people me-2"></i>{{ $t('header.about') }}
            </RouterLink>
          </li>

        </ul>

        <div class="d-flex flex-column flex-lg-row align-items-center gap-3 mobile-actions">

          <div class="dropdown w-100 w-lg-auto" ref="langDropdownRef">
            <button class="btn btn-icon-theme d-none d-lg-flex" type="button" @click.stop="toggleDropdown('lang')">
              <i class="bi bi-translate"></i>
            </button>
            <button class="btn custom-nav-link w-100 d-flex d-lg-none justify-content-center position-relative"
              type="button" @click.stop="toggleDropdown('lang')">
              <span><i class="bi bi-translate me-2"></i>Language</span>
              <i class="bi bi-chevron-down transition-icon position-absolute end-0 me-3"
                :class="{ 'rotate-180': openDropdown === 'lang' }"></i>
            </button>
            <ul class="dropdown-menu dropdown-menu-end custom-dropdown mt-2"
              :class="{ 'show': openDropdown === 'lang' }">
              <li>
                <button class="dropdown-item custom-item" @click="switchLanguage('en')">
                  <span class="me-2">🇺🇸</span> {{ $t('header.english') }}
                  <i v-if="locale === 'en'" class="bi bi-check ms-auto text-primary"></i>
                </button>
              </li>
              <li>
                <button class="dropdown-item custom-item" @click="switchLanguage('kh')">
                  <span class="me-2">🇰🇭</span> {{ $t('header.khmer') }}
                  <i v-if="locale === 'kh'" class="bi bi-check ms-auto text-primary"></i>
                </button>
              </li>
            </ul>
          </div>

          <div class="w-100 w-lg-auto">
            <button class="btn btn-icon-theme d-none d-lg-flex" @click="toggleTheme">
              <i :class="isDark ? 'bi bi-sun-fill' : 'bi bi-moon-fill'"></i>
            </button>
            <button class="btn custom-nav-link w-100 d-flex d-lg-none justify-content-center position-relative"
              @click="toggleTheme">
              <span><i class="bi me-2" :class="isDark ? 'bi-sun-fill' : 'bi-moon-fill'"></i>Theme</span>
              <span class="position-absolute end-0 me-3 small text-muted">{{ isDark ? 'Dark' : 'Light' }}</span>
            </button>
          </div>

          <div v-if="!authStore.isAuthenticated" class="d-flex flex-column flex-lg-row gap-2 w-100 w-lg-auto">
            <RouterLink :to="{ name: 'login' }" class="btn btn-ghost w-100 w-lg-auto" @click="closeAll">
              {{ $t('header.login') }}
            </RouterLink>
            <RouterLink :to="{ name: 'register' }" class="btn btn-primary-custom w-100 w-lg-auto" @click="closeAll">
              {{ $t('header.register') }}
            </RouterLink>
          </div>

          <div v-else class="dropdown user-dropdown w-100 w-lg-auto" ref="userDropdownRef"
            @mouseenter="onMouseEnter('user')" @mouseleave="onMouseLeave">

            <button class="btn p-0 border-0 w-100" type="button" @click="toggleDropdown('user')">
              <div class="user-pill p-0" :class="{ 'active': openDropdown === 'user' }">

                <div class="d-flex align-items-center justify-content-center w-100 d-lg-none px-3 py-2">
                  <div class="d-flex align-items-center">
                    <img :src="authStore.userProfile?.avatar" class="avatar-img" alt="avatar" />
                    <span class="fw-bold text-main">{{ authStore?.fullname?.split(' ')[0] }}</span>
                  </div>
                </div>

                <div class="d-none d-lg-flex align-items-center">
                  <img :src="authStore.userProfile?.avatar" class="avatar-img" alt="avatar" />
                  <span class="fw-bold small text-main">{{ authStore?.fullname?.split(' ')[0] }}</span>
                </div>

              </div>
            </button>

            <ul class="dropdown-menu dropdown-menu-end custom-dropdown profile-menu-fix"
              :class="{ 'show': openDropdown === 'user' }">
              <li class="px-3 py-3 border-bottom-custom mb-2">
                <div class="d-flex align-items-center gap-3">
                  <div>
                    <img class="avatar-img" :src="authStore.userProfile?.avatar" alt="">
                  </div>
                  <div class="overflow-hidden">
                    <div class="fw-bold text-main text-truncate">{{ authStore.userProfile?.fullname }}</div>
                    <div class="small text-muted text-truncate">{{ authStore.userProfile?.email }}</div>
                  </div>
                </div>
              </li>
              <li>
                <RouterLink class="dropdown-item custom-item" to="/dashboard" @click="closeAll">
                  <i class="bi bi-speedometer2 me-2"></i>{{ $t('header.dashboard') }}
                </RouterLink>
              </li>
              <li>
                <RouterLink class="dropdown-item custom-item" to="/profile" @click="closeAll">
                  <i class="bi bi-person me-2"></i>{{ $t('header.profile') }}
                </RouterLink>
              </li>
              <li>
                <hr class="dropdown-divider mx-2">
              </li>
              <li>
                <button class="dropdown-item custom-item text-danger fw-bold" @click="openLogoutModal">
                  <i class="bi bi-box-arrow-right me-2"></i>{{ $t('header.logout') }}
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </nav>

  <base-modal v-if="isModal" :title="$t('modal.logout_title')" @close="isModal = false">
    <template #body>
      <p class="mb-0 text-muted">{{ $t('modal.logout_body') }}</p>
    </template>
    <template #footer>
      <button class="btn btn-ghost" @click="isModal = false">{{ $t('modal.cancel') }}</button>
      <base-button variants="danger" :isLoading="authStore.isLogoutLoading" :disabled="authStore.isLogoutLoading"
        @click="handleLogout">
        {{ $t('modal.confirm') }}
      </base-button>
    </template>
  </base-modal>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch, computed } from "vue";
import { useAuthStore } from "@/stores/auth";
import { useRouter, useRoute } from "vue-router";
import { useToastNotification } from "@/utils/useToastNotification";
import { useI18n } from 'vue-i18n';

const authStore = useAuthStore();
const router = useRouter();
const route = useRoute();
const { toastSuccess, toastFail } = useToastNotification();
const { locale } = useI18n();

const isDark = ref(false);
const isModal = ref(false);
const isScrolled = ref(false);
const isMenuOpen = ref(false);
const openDropdown = ref(null);

const typingDropdownRef = ref(null);
const genDropdownRef = ref(null);
const userDropdownRef = ref(null);
const langDropdownRef = ref(null);

const isHomePage = computed(() => route.path === '/' || route.name === 'home');
const handleScroll = () => { isScrolled.value = window.scrollY > 20; };
const toggleMenu = () => { isMenuOpen.value = !isMenuOpen.value; document.body.style.overflow = isMenuOpen.value ? 'hidden' : ''; if (!isMenuOpen.value) openDropdown.value = null; };
const toggleDropdown = (name) => { openDropdown.value = openDropdown.value === name ? null : name; };
const onMouseEnter = (name) => { if (window.innerWidth > 991) openDropdown.value = name; };
const onMouseLeave = () => { if (window.innerWidth > 991) openDropdown.value = null; };
const closeAll = () => { isMenuOpen.value = false; openDropdown.value = null; document.body.style.overflow = ''; };
const switchLanguage = (lang) => { locale.value = lang; localStorage.setItem('lang', lang); closeAll(); };
const openLogoutModal = () => { closeAll(); isModal.value = true; };
const isParentActive = (paths) => paths.some(path => route.path.startsWith(path));

const toggleTheme = () => {
  isDark.value = !isDark.value;
  const theme = isDark.value ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
};

const handleLogout = async () => {
  const res = await authStore.logout();
  if (res?.result || true) { toastSuccess("Logged out", "See you soon!"); isModal.value = false; setTimeout(() => router.push({ name: "login" }), 1000); } else { toastFail("Error", "Logout failed"); }
};

const navBrand = () => { router.push('/'); closeAll(); };

const handleClickOutside = (event) => {
  if (openDropdown.value === 'typing' && typingDropdownRef.value && !typingDropdownRef.value.contains(event.target)) openDropdown.value = null;
  if (openDropdown.value === 'gen' && genDropdownRef.value && !genDropdownRef.value.contains(event.target)) openDropdown.value = null;
  if (openDropdown.value === 'lang' && langDropdownRef.value && !langDropdownRef.value.contains(event.target)) openDropdown.value = null;
};

watch(() => route.path, () => closeAll());

onMounted(async () => {
  await authStore.getProfile();
  if (localStorage.getItem("theme") === "dark") { isDark.value = true; document.documentElement.setAttribute("data-theme", "dark"); }
  window.addEventListener("scroll", handleScroll);
  document.addEventListener("click", handleClickOutside);
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
  document.removeEventListener("click", handleClickOutside);
});
</script>

<style scoped>
/* Core Navbar */
.navbar-custom {
  padding: 14px 0;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.navbar-scrolled,
.navbar-solid {
  background-color: var(--color-bg);
  padding: 10px 0;
  border-bottom: 1px solid var(--border-color);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.03);
}

/* Link Styles */
.custom-nav-link {
  color: var(--color-text) !important;
  font-weight: 500;
  padding: 8px 16px !important;
  border-radius: 12px;
  transition: background-color 0.2s ease, color 0.2s ease;
  margin: 0 2px;
  display: flex;
  align-items: center;
  border: 1px solid transparent;
}

.custom-nav-link:hover {
  color: var(--color-primary);
  background-color: var(--table-hover);
}

.active-parent,
.router-link-exact-active {
  background-color: var(--color-primary) !important;
  color: white !important;
  font-weight: 500;
}

/* Dropdown */
.custom-dropdown {
  background-color: var(--card-bg);
  border: 1px solid var(--border-color);
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  padding: 8px;
  margin-top: 10px;
  position: absolute;
  top: 100%;
  left: 0;
  min-width: 220px;
  display: none;
}

.custom-dropdown.show {
  display: block;
  animation: slideIn 0.2s ease;
}

.dropdown-menu-end {
  right: 0 !important;
  left: auto !important;
}

.profile-menu-fix {
  margin-top: 12px;
  right: 0;
  left: auto;
}

/* Desktop Hover Bridge */
@media (min-width: 992px) {

  .hover-trigger::after,
  .user-dropdown::after {
    content: '';
    position: absolute;
    top: 100%;
    left: 0;
    width: 100%;
    height: 15px;
    background: transparent;
  }
}

/* User Pill */
.user-pill {
  padding: 4px;
  border-radius: 50px;
  transition: background 0.2s;
  border: 1px solid transparent;
  display: flex;
  align-items: center;
  cursor: pointer;
}

.user-pill:hover,
.user-pill.active {
  background-color: var(--input-bg);
  border-color: var(--border-color);
}

.avatar-img {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid var(--card-bg);
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}

/* General UI */
.custom-item {
  color: var(--color-text);
  border-radius: 10px;
  padding: 8px 16px;
  font-size: 0.95rem;
  transition: all 0.2s;
  text-align: left;
  display: flex;
  align-items: center;
  width: 100%;
  background: none;
  border: none;
}

.custom-item:hover {
  background-color: var(--input-bg);
  color: var(--color-primary);
}

.logo-box {
  background: var(--color-primary);
  color: white;
  width: 34px;
  height: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  font-weight: 800;
  font-size: 1rem;
}

.title-text {
  color: var(--color-text);
  font-size: 1.25rem;
  letter-spacing: 0.5px;
}

.btn-icon-theme {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--input-bg);
  color: var(--text-muted);
  border: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.btn-icon-theme:hover {
  color: var(--color-primary);
  border-color: var(--color-primary);
}

.btn-primary-custom {
  background-color: var(--color-primary);
  color: white;
  border: none;
  padding: 8px 24px;
  border-radius: 10px;
  font-weight: 600;
  transition: opacity 0.2s;
}

.btn-primary-custom:hover {
  opacity: 0.9;
}

.btn-ghost {
  background: transparent;
  color: var(--color-text);
  border: 1px solid var(--border-color);
  padding: 8px 24px;
  border-radius: 10px;
  font-weight: 600;
  transition: all 0.2s;
}

.btn-ghost:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.text-main {
  color: var(--color-text);
}

.text-muted {
  color: var(--input-placeholder) !important;
}

.border-bottom-custom {
  border-bottom: 1px solid var(--border-color);
}

.rotate-180 {
  transform: rotate(180deg);
}

.transition-icon {
  transition: transform 0.3s ease;
}

/* Mobile */
@media (max-width: 991.98px) {
  .navbar-collapse {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background-color: var(--color-bg);
    z-index: 1050;
    padding: 100px 24px 40px;
    display: flex;
    flex-direction: column;
    overflow-y: auto;
    transform: translateX(100%);
    transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    opacity: 0;
    pointer-events: none;
  }

  .navbar-collapse.show {
    transform: translateX(0);
    opacity: 1;
    pointer-events: auto;
  }

  .navbar-nav {
    width: 100%;
    gap: 12px;
  }

  .custom-nav-link {
    font-size: 1.1rem;
    padding: 14px 20px !important;
    background-color: var(--input-bg);
    border-radius: 14px;
    text-align: center;
    border: 1px solid var(--border-color);
    justify-content: center;
  }

  .mobile-actions {
    margin-top: auto;
    width: 100%;
    padding-bottom: 2rem;
  }

  .custom-dropdown {
    position: static !important;
    transform: none !important;
    width: 100%;
    margin-top: 5px;
    box-shadow: none;
    border: none;
    background-color: rgba(0, 0, 0, 0.03);
    padding-left: 10px;
  }

  .custom-item {
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;
  }

  .custom-dropdown.show {
    animation: none;
  }

  .user-pill {
    width: 100%;
    justify-content: center;
  }
}

/* Hamburger */
.navbar-toggler {
  border: none !important;
  outline: none !important;
  box-shadow: none !important;
}

.hamburger {
  width: 24px;
  height: 20px;
  position: relative;
  cursor: pointer;
}

.hamburger .line {
  display: block;
  width: 100%;
  height: 2px;
  background-color: var(--color-text);
  border-radius: 2px;
  position: absolute;
  transition: 0.3s;
}

.hamburger .line:nth-child(1) {
  top: 0;
}

.hamburger .line:nth-child(2) {
  top: 50%;
  transform: translateY(-50%);
}

.hamburger .line:nth-child(3) {
  bottom: 0;
}

.hamburger.is-active .line:nth-child(1) {
  top: 50%;
  transform: translateY(-50%) rotate(45deg);
}

.hamburger.is-active .line:nth-child(2) {
  opacity: 0;
}

.hamburger.is-active .line:nth-child(3) {
  bottom: 50%;
  transform: translateY(50%) rotate(-45deg);
}

@keyframes slideIn {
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