// ==============================
// Fonts
// ==============================
import "@fontsource/arimo/400.css";
import "@fontsource/arimo/500.css";
import "@fontsource/arimo/700.css";
// ==============================
// Vendor CSS
// ==============================
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "vue3-toastify/dist/index.css";

// ==============================
// Vendor JS
// ==============================
import "bootstrap/dist/js/bootstrap.bundle.min.js";

// ==============================
// App Global CSS (LAST)
// ==============================
import "./assets/css/main.css";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "bootstrap-icons/font/bootstrap-icons.css";
import Toast from "vue3-toastify";
import "vue3-toastify/dist/index.css";
import { createApp } from "vue";
import { createPinia } from "pinia";

// ==============================
// App & Router
// ==============================
import App from "./App.vue";
import router from "./router";

// ==============================
// Plugins
// ==============================

// ==============================
// Global Layout Components
// ==============================
import Navbar from "./layout/Navbar.vue";
import Footer from "./layout/Footer.vue";

// ==============================
// Global UI Components
// ==============================
import BaseButton from "./components/ui/base/BaseButton.vue";
import BaseInput from "./components/ui/base/BaseInput.vue";
import BaseInputPass from "./components/ui/base/BaseInputPass.vue";
import BaseAuthForm from "./components/ui/base/BaseAuthForm.vue";
import BaseAuthFormLeftSide from "./components/ui/base/BaseAuthFormLeftSide.vue";
import BaseModal from "./components/ui/base/BaseModal.vue";
import BaseCard from "./components/ui/base/BaseCard.vue";
import Loading from "./components/common/Loading.vue";
import TableSkeleton from "./components/common/TableSkeleton.vue";


// ==============================
// Create App
// ==============================
const app = createApp(App);

// ==============================
// Plugins
// ==============================
app.use(createPinia());
app.use(router);
app.use(Toast, {
  position: "bottom-right", // Changed from top-center
  autoClose: 1500,
  transition: "slide", // 'slide' or 'bounce' works best for corner positioning
  newestOnTop: true, // Stack new toasts on top of old ones
});

// ==============================
// Register Global Components
// ==============================
app.component("Navbar", Navbar);
app.component("Footer", Footer);

app.component("BaseButton", BaseButton);
app.component("BaseInput", BaseInput);
app.component("BaseInputPass", BaseInputPass);
app.component("BaseAuthForm", BaseAuthForm);
app.component("BaseModal", BaseModal);
app.component("BaseCard", BaseCard)
app.component("Loading", Loading);
app.component("TableSkeleton", TableSkeleton);
app.component("BaseAuthFormLeftSide", BaseAuthFormLeftSide)

// ==============================
// Mount App
// ==============================
import { createI18n } from 'vue-i18n'
import { en } from './assets/lang/eng.js'
import { kh } from './assets/lang/kh.js'

const i18n = createI18n({
  legacy: false, // <--- THIS IS CRITICAL FOR SCRIPT SETUP
  globalInjection: true,
  locale: localStorage.getItem('lang') || 'kh',
  fallbackLocale: 'kh',
  messages: {
    en: en,
    kh: kh,
  }
});
app.use(i18n);
app.mount("#app");
