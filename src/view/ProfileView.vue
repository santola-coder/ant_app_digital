<template>
  <div class="container-fluid page-container min-vh-100 py-5">
    <div class="container">
      <header class="mb-5 border-bottom-custom pb-4">
        <div class="d-flex align-items-center justify-content-between">
          <div>
            <h2 class="fw-bold title-text display-6 mb-1">
              <i class="bi bi-person-circle"></i>
              Account Settings
            </h2>
            <p class="subtitle-text fs-5 mb-0">
              Manage your credentials and track your progress
            </p>
          </div>
        </div>
      </header>

      <div class="row g-4 g-lg-5">
        <div class="col-lg-3">
          <div class="sticky-lg-top" style="top: 100px; z-index: 1">
            <CardProfile @edit-photo="handlePhotoEdit" />
          </div>
        </div>

        <div class="col-lg-9">
          <div class="card card-modern mb-5">
            <div class="card-body p-4 p-lg-5">
              <div class="d-flex justify-content-between align-items-center mb-4 border-bottom-custom pb-3">
                <div class="d-flex align-items-center">
                  <div class="icon-box bg-primary bg-opacity-10 text-primary me-3">
                    <i class="bi bi-person-badge-fill"></i>
                  </div>
                  <div>
                    <h5 class="fw-bold title-text mb-0">Identity & Summary</h5>
                    <p class="small text-muted-custom mb-0">
                      Public profile information
                    </p>
                  </div>
                </div>

                <button v-if="!isUpdateProfile" @click="isUpdateProfile = true"
                  class="btn btn-light-custom rounded-pill px-4">
                  <i class="bi bi-pencil me-2"></i>Edit
                </button>
              </div>

              <div class="row">
                <div class="col-md-7">
                  <div class="row g-4">
                    <div class="col-12">
                      <label class="form-label label-custom">Display Name</label>
                      <div class="d-flex gap-2">
                        <div class="input-wrapper w-100">
                          <i class="bi bi-person input-icon"></i>
                          <input type="text" class="form-control form-control-modern ps-5" v-model="fullname"
                            :disabled="!isUpdateProfile" placeholder="Your Name" />
                        </div>
                        <template v-if="isUpdateProfile">
                          <base-button class="px-4" variants="primary-custom"
                            :isLoading="profileStore.isUpdateProfileLoading" @click="handleUpdateProfile">
                            Save
                          </base-button>
                          <button class="btn btn-light-custom px-3" @click="isUpdateProfile = false">
                            Cancel
                          </button>
                        </template>
                      </div>
                    </div>
                    <div class="col-10">
                      <label class="form-label label-custom">Email Address</label>
                      <div class="input-wrapper">
                        <i class="bi bi-envelope input-icon"></i>
                        <input type="email" class="form-control form-control-modern ps-5" v-model="email" disabled />
                        <i class="bi bi-lock-fill lock-icon" title="Email cannot be changed directly"></i>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="col-md-5 border-start-md ps-md-4">
                  <label class="form-label label-custom mb-3 fw-bold text-uppercase" style="letter-spacing: 1px;">
                    Typing Proficiency
                  </label>

                  <div class="row g-3 mb-4">
                    <div class="col-6">
                      <div>
                        <span class="stat-label-mini d-block small">BEST WPM</span>
                        <span class="fw-bold fs-3 title-text">{{ typingStore.summaryTypingData?.best_wpm || 0 }}</span>
                      </div>
                    </div>
                    <div class="col-6">
                      <div>
                        <span class="stat-label-mini d-block small">TOTAL TESTS</span>
                        <span class="fw-bold fs-3 title-text">{{ typingStore.summaryTypingData?.total_test || 0
                        }}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div class="mb-4">
                      <div class="d-flex justify-content-between mb-1">
                        <span class="stat-label-mini fw-semibold">AVG ACCURACY</span>
                        <span class="text-success fw-bold">{{ Math.round(typingStore.summaryTypingData?.avg_accuracy) ||
                          0 }}%</span>
                      </div>
                      <div class="progress rounded-pill" style="height: 8px; background-color: rgba(0,0,0,0.05);">
                        <div class="progress-bar bg-success rounded-pill shadow-sm" role="progressbar"
                          :style="{ width: (typingStore.summaryTypingData?.avg_accuracy || 0) + '%' }">
                        </div>
                      </div>
                    </div>

                    <div class="mb-4">
                      <div class="d-flex justify-content-between mb-1">
                        <span class="stat-label-mini fw-semibold">AVG SPEED</span>
                        <span class="title-text fw-bold">{{ Math.round(typingStore.summaryTypingData?.avg_wpm) || 0 }}
                          WPM</span>
                      </div>
                      <div class="progress rounded-pill" style="height: 8px; background-color: rgba(0,0,0,0.05);">
                        <div class="progress-bar bg-primary rounded-pill shadow-sm" role="progressbar"
                          :style="{ width: (typingStore.summaryTypingData?.avg_wpm / 80 * 100) + '%' }">
                        </div>
                      </div>
                    </div>

                    <div>
                      <div class="d-flex justify-content-between mb-1">
                        <span class="stat-label-mini fw-semibold">RAW SPEED</span>
                        <span class="text-secondary fw-bold">{{ Math.round(typingStore.summaryTypingData?.avg_rawWpm) ||
                          0 }}
                          <small>RAW</small></span>
                      </div>
                      <div class="progress rounded-pill" style="height: 8px; background-color: rgba(0,0,0,0.05);">
                        <div class="progress-bar bg-info rounded-pill shadow-sm" role="progressbar"
                          :style="{ width: (typingStore.summaryTypingData?.avg_rawWpm / 80 * 100) + '%' }">
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="card card-modern mb-5">
            <div class="card-body p-4 p-lg-5">
              <div class="d-flex align-items-center mb-5">
                <div class="icon-box bg-warning bg-opacity-10 text-warning me-3">
                  <i class="bi bi-shield-lock-fill"></i>
                </div>
                <div>
                  <h5 class="fw-bold title-text mb-0">Security</h5>
                  <p class="small text-muted-custom mb-0">
                    Manage email and password
                  </p>
                </div>
              </div>

              <div class="row g-5">
                <div class="col-lg-6">
                  <h6 class="fw-bold title-text mb-3">Update Email</h6>
                  <div class="v-stack gap-3">
                    <div class="mb-3">
                      <label class="form-label label-custom mb-2">New Email Address</label>
                      <div class="input-wrapper">
                        <i class="bi bi-envelope input-icon"></i>
                        <input type="email" class="form-control form-control-modern ps-5" v-model="newEmail"
                          placeholder="New email address" @input="validateEmail" />
                      </div>
                      <div v-if="errors.newEmail" class="text-danger small ms-2 mt-1">
                        {{ errors.newEmail }}
                      </div>
                    </div>

                    <div class="mb-3">
                      <label class="form-label label-custom mb-2">Current Password</label>
                      <div class="input-wrapper">
                        <i class="bi bi-key input-icon"></i>
                        <input :type="isShowPassword ? 'text' : 'password'"
                          class="form-control form-control-modern ps-5 pe-5" v-model="password"
                          placeholder="Confirm with current password" @input="validateFieldPass" />
                        <button class="btn btn-link p-0 password-toggle" type="button"
                          @click="isShowPassword = !isShowPassword">
                          <i :class="isShowPassword ? 'bi bi-eye' : 'bi bi-eye-slash'
                            "></i>
                        </button>
                      </div>
                      <div v-if="errors.password" class="text-danger small ms-2 mt-1">
                        {{ errors.password }}
                      </div>
                    </div>

                    <div class="text-end mt-2">
                      <base-button @click="handleChangeEmail" variants="primary-custom" class="w-100"
                        :isLoading="profileStore.isChangeEmailLoading">
                        Update Email
                      </base-button>
                    </div>
                  </div>
                </div>

                <div class="d-none d-lg-block border-end-custom" style="width: 1px; margin: 0 -1px"></div>

                <div class="col-lg-6">
                  <h6 class="fw-bold title-text mb-3">Change Password</h6>
                  <div class="v-stack gap-3">
                    <div class="mb-3">
                      <label class="form-label label-custom mb-2">Current Password</label>
                      <div class="input-wrapper">
                        <i class="bi bi-key input-icon"></i>
                        <input :type="isShowCurrent ? 'text' : 'password'"
                          class="form-control form-control-modern ps-5 pe-5" v-model="currentPass"
                          placeholder="Enter current password" @input="validateCurrentPassword" />
                        <button class="btn btn-link p-0 password-toggle" type="button"
                          @click="isShowCurrent = !isShowCurrent">
                          <i :class="isShowCurrent ? 'bi bi-eye' : 'bi bi-eye-slash'
                            "></i>
                        </button>
                      </div>
                      <div v-if="errors.currentPass" class="text-danger small ms-2 mt-1">
                        {{ errors.currentPass }}
                      </div>
                    </div>

                    <div class="mb-3">
                      <label class="form-label label-custom mb-2">New Password</label>
                      <div class="input-wrapper">
                        <i class="bi bi-lock input-icon"></i>
                        <input :type="isShowNew ? 'text' : 'password'"
                          class="form-control form-control-modern ps-5 pe-5" v-model="newPass"
                          placeholder="Enter new password" @input="validateNewPassword" />
                        <button class="btn btn-link p-0 password-toggle" type="button" @click="isShowNew = !isShowNew">
                          <i :class="isShowNew ? 'bi bi-eye' : 'bi bi-eye-slash'"></i>
                        </button>
                      </div>
                      <div v-if="errors.newPass" class="text-danger small ms-2 mt-1">
                        {{ errors.newPass }}
                      </div>
                    </div>

                    <div class="text-end pt-2">
                      <base-button @click="handleChangePass" :isLoading="profileStore.isChangePasswordLoading"
                        variants="primary-custom" class="w-100">
                        Update Password
                      </base-button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="card card-modern border-danger-subtle bg-danger-soft">
            <div class="card-body p-4 d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
              <div>
                <h6 class="fw-bold text-danger mb-1">Delete Account</h6>
                <p class="small mb-0 text-cardDelete">
                  Once you delete your account, there is no going back. Please
                  be certain.
                </p>
              </div>
              <button class="btn btn-outline-danger rounded-pill px-4" @click="isModalDeleteAcc = true">
                Delete Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-if="isModalEmail">
      <base-modal>
        <template #body>
          <div class="text-center py-3">
            <div class="icon-box bg-success bg-opacity-10 text-success mx-auto mb-3 rounded-circle"
              style="width: 60px; height: 60px">
              <i class="bi bi-envelope-check-fill fs-3"></i>
            </div>
            <h5 class="fw-bold title-text">Check Your Inbox</h5>
            <p class="text-muted-custom">
              We've sent a verification link to your new email. Please check
              your inbox.
            </p>
          </div>
        </template>
        <template #footer>
          <base-button @click="btnOk" variants="primary" class="w-100">Got it</base-button>
        </template>
      </base-modal>
    </div>

    <div v-if="isModalDeleteAcc">
      <base-modal @close="isModalDeleteAcc = false">
        <template #body>
          <div class="text-center mb-4">
            <i class="bi bi-exclamation-triangle-fill text-danger fs-1"></i>
            <h4 class="fw-bold title-text mt-3">Are you absolutely sure?</h4>
            <p class="text-muted-custom">
              This action will permanently delete your account and remove all
              data.
            </p>
          </div>
          <label class="form-label label-custom">Enter Password to Confirm</label>

          <div class="input-wrapper">
            <i class="bi bi-key input-icon"></i>
            <input :type="isPasswordDeleteAcc ? 'text' : 'password'" class="form-control form-control-modern ps-5 pe-5"
              v-model="passwordDeleteAcc" placeholder="Your password" @input="validatePassword" />
            <button class="btn btn-link p-0 password-toggle" type="button"
              @click="isPasswordDeleteAcc = !isPasswordDeleteAcc">
              <i :class="isPasswordDeleteAcc ? 'bi bi-eye' : 'bi bi-eye-slash'"></i>
            </button>
          </div>
          <div v-if="errors.passwordDeleteAcc" class="text-danger small ms-2 mt-1">
            {{ errors.passwordDeleteAcc }}
          </div>
        </template>
        <template #footer>
          <button class="btn btn-light-custom me-2" @click="isModalDeleteAcc = false">
            Cancel
          </button>
          <base-button @click="handaleDeleteAccount" variants="danger"
            :isLoading="profileStore.isDeleteAccountLoading">Delete
            Account</base-button>
        </template>
      </base-modal>
    </div>
  </div>
</template>

<script setup>
// --- YOUR LOGIC (Unchanged) ---
import { useAuthStore } from "@/stores/auth";
import { useTypingStore } from "@/stores/typing";
import { useRouter, useRoute } from "vue-router";
import { onMounted, ref } from "vue";
import { useRequiredValidator } from "@/composable/useRequiredValidator";
import { useEmailValidator } from "@/composable/useEmailValidator";
import { usePasswordValidator } from "@/composable/usePasswordValidator";
import { useToastNotification } from "@/utils/useToastNotification";
import { useProfileStore } from "@/stores/profile";
import CardProfile from "@/components/common/CardProfile.vue";

const { errors, validateField } = useRequiredValidator();
const { validateEmail: checkEmail } = useEmailValidator();
const { validatePassword: checkPassword } = usePasswordValidator();
const { toastSuccess, toastFail } = useToastNotification();

// =====> validater block 
const validateFieldPass = () =>
  validateField("password", password.value, "Password is required");
const validateEmail = () => {
  const result = checkEmail(newEmail.value);
  errors.newEmail = result.message;
  return result.isValid;
};
const validateCurrentPassword = () => {
  const result = checkPassword(currentPass.value);
  errors.currentPass = result.message;
  return result.isValid;
};
const validateNewPassword = () => {
  const result = checkPassword(newPass.value);
  errors.newPass = result.message;
  return result.isValid;
};
const validatePassword = () => {
  const result = checkPassword(passwordDeleteAcc.value);
  errors.passwordDeleteAcc = result.message;
  return result.isValid;
};

// =====> state connection
const authStore = useAuthStore();
const profileStore = useProfileStore();
const typingStore = useTypingStore();
const router = useRouter();
const routes = useRoute();

// =====> state logic
let email = ref('')
let currentPass = ref("");
let newPass = ref("");
let fullname = ref("");
let password = ref("");
let newEmail = ref("");
let passwordDeleteAcc = ref("");
let isUpdateProfile = ref(false);

let isShowCurrent = ref(false);
let isShowNew = ref(false);
let isShowPassword = ref(false);
let isModalEmail = ref(false);
let isModalDeleteAcc = ref(false);
let isPasswordDeleteAcc = ref(false);

const handleChangePass = async () => {
  let isValid = ref(true);
  if (!validateCurrentPassword()) isValid.value = false;
  if (!validateNewPassword()) isValid.value = false;
  if (!isValid.value) return;
  try {
    let res = await profileStore.changePassword({
      currentPassword: currentPass.value,
      newPassword: newPass.value,
    });
    if (res.result) {
      toastSuccess("Change Password Success.", ", Please Login Again!!");
      setTimeout(() => {
        router.push({ name: "login" });
      }, 1500);
    }
  } catch (err) {
    if (err && err.data) {
      toastFail("Change Password Fail.", err.data.details);
    }
  }
};

const handleChangeEmail = async () => {
  const isValid = ref(true);
  if (!validateEmail()) isValid.value = false;
  if (!validateFieldPass()) isValid.value = false;
  if (!isValid.value) return;
  try {
    const res = await profileStore.changeEmailRequest({
      newEmail: newEmail.value,
      password: password.value,
    });
    if (res.result) {
      toastSuccess(
        "Success Request.",
        "Please check message in your " + newEmail.value,
      );
    }
  } catch (err) {
    if (err && err.data) {
      toastFail("Update email fail.", err.data.message);
    }
  }
};

function btnOk() {
  isModalEmail.value = false;
  authStore.clearAuth();
  router.push({ name: "login" });
}

const handaleDeleteAccount = async () => {
  try {
    const res = await profileStore.deleteAccount({
      password: passwordDeleteAcc.value,
    });
    if (res.result) {
      toastSuccess("Delete Account Success.", "Your account has been deleted");
      setTimeout(() => {
        isModalDeleteAcc.value = false;
        router.push({ name: "login" });
      }, 1000);
    }
  } catch (err) {
    if (err && err.data) {
      toastFail("Delete account fail.", err.data.message);
    }
  }
};

const handleUpdateProfile = async () => {
  try {
    const res = await profileStore.updateProfile({ fullname: fullname.value });
    if (res.result) {
      isUpdateProfile.value = false;
      toastSuccess("Update Username Success.", "Your username has been updated");
    }
  } catch (err) {
    if (err && err.data) {
      toastFail("Update profile failed.", err.data.message);
    }
  }
};

const handlePhotoEdit = () => {
  console.log("Photo edit triggered");
};

onMounted(async () => {
  await authStore.getProfile();
  await typingStore.getSummary();

  fullname.value = authStore.userProfile.fullname;
  email.value = authStore.userProfile.email;

  // confirm change email with token
  let token = ref(routes.query.token);
  if (token.value) {
    try {
      const res = await profileStore.verifyEmail({ token: token.value });
      if (res.result) {
        isModalEmail.value = true;
        token.value = null;
      }
    } catch (err) {
      if (err && err.data) {
        toastFail("Update profile failed.", err.data.message);
      }
    }
  }
});
</script>

<style scoped>
/* =========================================
   1. GLOBAL & TYPOGRAPHY
   ========================================= */
.page-container {
  background-color: var(--color-bg);
  transition: background-color 0.3s ease;
}

.title-text {
  color: var(--color-text);
}

.subtitle-text {
  color: var(--text-muted);
  opacity: 0.8;
}

.text-muted-custom {
  color: var(--text-muted);
}

/* =========================================
   2. CARDS
   ========================================= */
.card-modern {
  background-color: var(--card-bg);
  border: 1px solid var(--input-border);
  /* The "stroke" */
  border-radius: 0.7rem;
  box-shadow: var(--card-shadow);
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.06);
}

.card-modern:hover {
  box-shadow: 0 15px 50px -10px rgba(0, 0, 0, 0.08);
}

.border-danger-subtle {
  border-color: rgba(220, 53, 69, 0.25) !important;
}

.bg-danger-soft {
  background-color: rgba(220, 53, 69, 0.03);
}

/* =========================================
   3. INPUTS (FIXED SIZE & COLOR)
   ========================================= */
.label-custom {
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--text-muted);
  letter-spacing: 0.5px;
  margin-bottom: 0.5rem;
}

.input-wrapper {
  position: relative;
}

/* FIX: Ensure Inputs have fixed height and solid borders */
.form-control-modern {
  height: 50px;
  background-color: var(--input-bg);
  color: var(--color-text) !important;
  border: 1px solid var(--border-color);
  /* Visible subtle border */
  border-radius: 0.7rem;
  padding: 12px 16px;
  font-size: 0.95rem;
  transition: all 0.2s ease;
}

.form-control-modern::placeholder {
  color: var(--text-muted);
  opacity: 0.7;
}

/* Specific handling for textarea to allow resizing height */
textarea.form-control-modern {
  height: auto;
}

.form-control-modern:focus {
  background-color: var(--card-bg);
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(var(--color-primary-rgb), 0.1);
  color: var(--color-text);
}

.form-control-modern:disabled {
  background-color: var(--table-hover);
  opacity: 0.7;
  cursor: not-allowed;
}

/* FIX: Icon Positioning */
.input-icon {
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-muted);
  font-size: 1.2rem;
  pointer-events: none;
  z-index: 2;
}

/* Special Class for Textarea Icon (Top aligned) */
.textarea-icon {
  top: 25px;
  /* Adjust based on padding */
  transform: none;
}

.lock-icon {
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-muted);
  z-index: 2;
}

.password-toggle {
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-muted);
  text-decoration: none;
  z-index: 5;
  background: transparent;
  border: none;
  display: flex;
  align-items: center;
}

.password-toggle:hover {
  color: var(--color-primary);
}

/* =========================================
   4. BUTTONS & UTILITIES
   ========================================= */
.btn-primary-custom {
  background-color: var(--color-primary);
  color: white;
  border: none;
  padding: 0 24px;
  border-radius: 12px;
  height: 50px;
  /* Match input height */
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.btn-primary-custom:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}

.btn-light-custom {
  background-color: var(--input-bg);
  color: var(--color-text);
  border: 1px solid var(--border-color);
  padding: 0 24px;
  border-radius: 12px;
  height: 50px;
  /* Match input height */
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.btn-light-custom:hover {
  background-color: var(--border-color);
}

/* Small buttons (Edit toggle) */
.btn-action {
  height: 40px;
  padding: 0 20px;
  font-size: 0.9rem;
}

/* =========================================
   5. Progress Bars & Stats
   ========================================= */
.stat-label-mini {
  display: block;
  font-size: 0.65rem;
  font-weight: 700;
  color: var(--text-muted);
  margin-top: 2px;
}

.progress-bar {
  transition: width 1.5s cubic-bezier(0.34, 1.56, 0.64, 1);
  /* ធ្វើឱ្យ Progress រត់មកបែប Smooth */
}

.stat-label-mini {
  font-size: 0.7rem;
  letter-spacing: 0.5px;
  color: #6c757d;
  text-transform: uppercase;
}

.icon-box {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
}

.border-bottom-custom {
  border-bottom: 1px solid var(--border-color);
}

.border-end-custom {
  border-right: 1px solid var(--border-color);
}

.text-cardDelete {
  color: var(--color-text);
}

/* Responsive */
@media (max-width: 991px) {
  .border-end-custom {
    border-right: none;
    margin: 0;
    padding-bottom: 2rem;
    border-bottom: 1px solid var(--border-color);
  }

  .border-start-md {
    border-left: none;
    margin-top: 1rem;
    padding-left: 0 !important;
  }
}
</style>
