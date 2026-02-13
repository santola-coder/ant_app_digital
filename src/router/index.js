import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "@/stores/auth";
// component
import Login from "@/authentication/Login.vue";
import Register from "@/authentication/Register.vue";
import SendOtp from "@/authentication/SendOtp.vue";
import VerifyEmail from "@/authentication/VerifyEmail.vue";
import AuthLayout from "@/layouts/AuthLayout.vue";
import UserLayout from "@/layouts/UserLayout.vue";
import AboutUsView from "@/view/AboutUsView.vue";
import DashboardView from "@/view/typing/DashboardView.vue";
import HomeView from "@/view/HomeView.vue";
import SpinWheelView from "@/view/SpinWheelView.vue";
import TypingView from "@/view/typing/TypingView.vue";
import ProfileView from "@/view/ProfileView.vue";
import ForgetPassword from "@/authentication/ForgetPassword.vue";
import ResetPassword from "@/authentication/ResetPassword.vue";
import NotFoundView from "@/view/NotFoundView.vue";
import ForbiddenView from "@/view/ForbiddenView.vue";
import TypingPreviewView from "@/view/typing/TypingPreviewView.vue";
import CVGenerateView from "@/view/CVGenerateView.vue";
import ResultTypingView from "@/view/typing/ResultTypingView.vue";
import ContactUsView from "@/view/ContactUsView.vue";
import ColorGenerateView from "@/view/ColorGenerateView.vue";
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // -----> user view
    {
      path: "/",
      component: UserLayout,
      // -----> to validate when login ready
      meta: { requiresAuth: true },
      children: [
        {
          path: "",
          component: HomeView,
          name: "home",
          meta: { title: "Home" },
        },
        {
          path: "dashboard",
          component: DashboardView,
          name: "dashboard",
          meta: { title: "Dashboard" },
        },
        {
          path: "typing",
          component: TypingView,
          name: "typing",
          meta: { title: "Typing Test" },
        },
        {
          path: "cv-generate",
          component: CVGenerateView,
          name: "cv.generate",
          meta: { title: "CV Generator" }
        },
        {
          path: "color-generate",
          component: ColorGenerateView,
          name: "color.generate",
          meta: { title: "Color Generator" }
        },
        {
          path: "typing-result",
          component: ResultTypingView,
          name: "typing.result",
          meta: { title: "Your Typing" }
        }
        ,
        {
          path: "about-us",
          component: AboutUsView,
          name: "about.us",
          meta: { title: "About US" },
        },
        {
          path: "contact-us",
          component: ContactUsView,
          name: "contact.us",
          meta: { title: "Contact US" },
        },
        {
          path: "spin",
          component: SpinWheelView,
          name: "spin.wheel",
          meta: { title: "Spin" },
        },
        {
          path: "profile",
          component: ProfileView,
          name: "profile",
          meta: { title: "Profile" },
        },
        {
          path: "verify-change-email",
          component: ProfileView,
          name: "verify-change-email",
          meta: { title: "Profile" },
        },
        {
          path: "typing/:id",
          component: TypingPreviewView,
          name: "typing.detail",
          meta: { title: "Typing Detail" }
        }
      ],
    },
    // -----> authentication view
    {
      path: "/",
      component: AuthLayout,
      meta: { guestOnly: true },
      children: [
        {
          path: "login",
          component: Login,
          name: "login",
          meta: { title: "Login" },
        },
        {
          path: "register",
          component: Register,
          name: "register",
          meta: { title: "Register" },
        },
        {
          path: "verify",
          name: "verify-account",
          children: [
            {
              path: "email",
              component: SendOtp,
              name: "verify.email",
              meta: { title: "Verify Email" },
            },
            {
              path: "otP",
              component: VerifyEmail,
              name: "verify.opt",
              meta: { title: "Confirm OTP" },
            }
          ]
        },
        {
          path: "forget-password",
          component: ForgetPassword,
          name: "forget.password",
          meta: { title: "ForgetPassword" }
        },
        {
          path: "/reset-password",
          component: ResetPassword,
          name: "reset.password",
          meta: { title: "ResetPassword" }
        },
      ],
    },
    ,
    {
      path: "/403",
      name: "page.403",
      component: ForbiddenView,
      meta: {
        title: "403 Forbidden"
      }
    },
    {
      path: "/:catchAll(.*)",
      name: "page.404",
      component: NotFoundView,
      meta: {
        title: "404 Not Found"
      },
    },
  ],
  // linkActiveClass: "active",
});

router.beforeEach(async (to) => {
  const authStore = useAuthStore();
  // title tab
  document.title = to.meta.title;

  // -----> check merl tar mean token and user or not
  if (authStore.authToken && !authStore.currentUser) {
    try {
      authStore.loadUserFromStorage();

    } catch (e) {
      authStore.logout();
      return { name: "login" };
    }
  }

  // -----> if user not login still login page
  if (!authStore.isAuthenticated && to.meta.requiresAuth) {
    return { name: "login" };
  }

  // -----> if user login ready cannot tv login
  if (authStore.isAuthenticated && to.meta.guestOnly) {
    return { name: "home" };
  }

  // -----> clear
  return true;
});

export default router;