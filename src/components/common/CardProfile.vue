<template>
  <div class="card card-custom border-0 shadow-sm animate-slide-down h-100">
    <div class="card-body p-0 position-relative">
      <!-- background bar banner -->
      <div class="profile-banner"></div>

      <div v-if="authStore.isGetProfileLoading" class="d-flex flex-column align-items-center text-center p-4 pt-0"
        style="margin-top: -50px">
        <div class="avatar-wrapper mb-3">
          <div class="avatar-box skeleton-item"></div>
        </div>
        <div class="skeleton-item mb-2" style="width: 60%; height: 24px;"></div>
        <div class="skeleton-item mb-3" style="width: 40%; height: 16px;"></div>
        <div class="skeleton-item rounded-pill mb-3" style="width: 50%; height: 32px;"></div>

        <div class="border-bottom-custom w-100 mb-4"></div>

        <div class="w-100 text-start px-2">
          <div class="skeleton-item mb-3" style="width: 30%; height: 14px;"></div>
          <div class="row g-2">
            <div v-for="i in 4" :key="i" class="col-6">
              <div class="stat-box bg-input border-0">
                <div class="skeleton-item mx-auto mb-1" style="width: 50%; height: 20px;"></div>
                <div class="skeleton-item mx-auto" style="width: 70%; height: 10px;"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-else class="d-flex flex-column align-items-center text-center p-4 pt-0" style="margin-top: -50px">
        <div class="avatar-wrapper mb-3">
          <div v-if="currentAvatar" class="avatar-box">
            <img :src="currentAvatar" alt="Profile" class="avatar-img" />
            <div class="avatar-overlay">
              <button class="btn btn-icon-sm btn-light rounded-circle shadow-sm me-2" @click="isModalUpload = true"
                title="Edit Photo">
                <i class="bi bi-pencil-fill text-primary"></i>
              </button>
              <button class="btn btn-icon-sm btn-danger rounded-circle shadow-sm" @click="isModalDelete = true"
                title="Remove Photo">
                <i class="bi bi-trash-fill"></i>
              </button>
            </div>
          </div>

          <div v-else class="avatar-box placeholder-box">
            <span class="initials">
              <img src="../../assets/images/default-avatar.png" alt="">
            </span>
            <div class="avatar-overlay">
              <button class="btn btn-icon-sm btn-light rounded-circle shadow-sm me-2" @click="isModalUpload = true"
                title="Edit Photo">
                <i class="bi bi-pencil-fill text-primary"></i>
              </button>
              <button class="btn btn-icon-sm btn-danger rounded-circle shadow-sm" @click="isModalDelete = true"
                title="Remove Photo">
                <i class="bi bi-trash-fill"></i>
              </button>
            </div>
          </div>
        </div>

        <h4 class="fw-bold title-text mb-1">
          {{ authStore.userProfile?.fullname || "User" }}
        </h4>
        <p class="text-muted-custom mb-3 small">
          {{ authStore.userProfile?.email }}
        </p>

        <span class="badge bg-primary bg-opacity-10 text-primary px-3 py-2 rounded-pill fw-medium mb-3">
          Member since {{ formatDate(authStore.userProfile?.registeredAt) }}
        </span>
      </div>

      <div class="border-bottom-custom mx-4"></div>

      <div class="p-4">
        <h6 class="fw-bold title-text mb-3 small text-uppercase">
          Base Performance
        </h6>

        <div class="row g-2">
          <div class="col-6">
            <div class="stat-box bg-input">
              <span class="stat-value text-success">{{
                typingStore.summaryTypingData?.best_wpm || 0
              }}</span>
              <span class="stat-label">WPM</span>
            </div>
          </div>

          <div class="col-6">
            <div class="stat-box bg-input">
              <span class="stat-value text-info">{{ typingStore.summaryTypingData?.best_accuracy || 0 }}%</span>
              <span class="stat-label">Accuracy</span>
            </div>
          </div>

          <div class="col-6">
            <div class="stat-box bg-input">
              <span class="stat-value title-text">{{
                typingStore.summaryTypingData?.best_rawWpm || 0
              }}</span>
              <span class="stat-label">Raw WPM</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-if="isModalUpload">
      <base-modal title="Upload Profile Picture" @close="isModalUpload = false">
        <template #body>
          <div class="cropper-wrapper bg-light rounded-3 overflow-hidden mb-3" v-if="uploadedImage">
            <cropper class="cropper" :src="uploadedImage" ref="cropperRef" :stencil-props="{ aspectRatio: 1 }" />
          </div>
          <label class="btn btn-outline-primary w-100">
            <i class="bi bi-upload me-2"></i>Choose Image

            <input type="file" hidden @change="onThumbnailChange" accept="image/*" />
          </label>
        </template>
        <template #footer>
          <base-button @click="isModalUpload = false" variants="secondary" class="me-2">Cancel</base-button>
          <base-button @click="handleUploadAvatar" :isLoading="profileStore.isUploadAvatarLoading"
            variants="primary">Save Photo</base-button>
        </template>
      </base-modal>
    </div>

    <div v-if="isModalDelete">
      <base-modal title="Remove Photo?" @close="isModalDelete = false">
        <template #body>
          <p class="text-muted-custom">
            Are you sure you want to remove your profile picture? This will
            revert to your default initials avatar.
          </p>
        </template>
        <template #footer>
          <base-button @click="isModalDelete = false" variants="secondary" class="me-2">Cancel</base-button>
          <base-button @click="handleDeleteAvatar" :isLoading="profileStore.isDeleteAvatarLoading"
            variants="danger">Yes, Remove</base-button>
        </template>
      </base-modal>
    </div>
  </div>
</template>

<script setup>
import { useTypingStore } from "@/stores/typing";
import { useAuthStore } from "@/stores/auth";
import { useProfileStore } from "@/stores/profile";
import { onMounted, ref, computed } from "vue";
import { formatDate } from "@/utils/dateFormat";
import { Cropper } from "vue-advanced-cropper";
import "vue-advanced-cropper/dist/style.css";
import { useToastNotification } from "@/utils/useToastNotification";

const { toastSuccess, toastFail } = useToastNotification();
const typingStore = useTypingStore();
const authStore = useAuthStore();
const profileStore = useProfileStore();

let isModalUpload = ref(false);
let isModalDelete = ref(false);
let cropperRef = ref(null);
let uploadedImage = ref(null);

const currentAvatar = computed(() => authStore.userProfile?.avatar);

const onThumbnailChange = (event) => {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => (uploadedImage.value = ev.target.result);
  reader.readAsDataURL(file);
};

const handleUploadAvatar = async () => {
  if (!cropperRef.value) return;
  const { canvas } = cropperRef.value.getResult();
  if (canvas) {
    const avatar = canvas.toDataURL("image/jpeg", 0.8);
    try {
      const res = await profileStore.uploadAvatarBase64(avatar);
      uploadedImage.value = null;
      if (res.result) toastSuccess("Upload Success", "Avatar uploaded.");
    } catch (err) {
      if (err.response) toastFail("Upload Fail", err.data.message);
    }
    await authStore.getProfile();
    isModalUpload.value = false;
  }
};

const handleDeleteAvatar = async () => {
  try {
    const res = await profileStore.deleteAvatar();
    if (res.result) toastSuccess("Success", "Avatar removed.");
  } catch (err) {
    if (err.response) toastFail("Error", err.data.message);
  } finally {
    isModalDelete.value = false;
  }
};

onMounted(async () => {
  await typingStore.getSummary();
  await authStore.getProfile();
});
</script>

<style scoped>
.card-custom {
  background-color: var(--card-bg);
  border: 1px solid var(--border-color);
  border-radius: 0.7rem;
}

/* Banner */
.profile-banner {
  height: 90px;
  border-radius: 0.7rem;
  background: linear-gradient(135deg,
      var(--color-primary),
      var(--color-primary-light));
  width: 100%;
}

/* Avatar */
.avatar-wrapper {
  position: relative;
  width: 100px;
  height: 100px;
  margin: 0 auto;
}

.avatar-box {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  overflow: hidden;
  position: relative;
  border: 4px solid var(--card-bg);
  /* Use card-bg to blend with cutout */
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  background-color: var(--card-bg);
}

.avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Placeholder */
.placeholder-box {
  background: var(--input-bg);
  color: var(--color-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  border: 4px solid var(--card-bg);
}

.initials {
  font-size: 2.2rem;
  font-weight: 700;
}

/* Overlay & Buttons */
.avatar-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.2s ease;
}

.avatar-box:hover .avatar-overlay {
  opacity: 1;
}

.upload-btn {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid var(--card-bg);
  cursor: pointer;
}

/* Stats */
.stat-box {
  background-color: var(--input-bg);
  border-radius: 12px;
  padding: 10px;
  text-align: center;
  height: 100%;
  border: 1px solid var(--border-color);
}

.stat-value {
  display: block;
  font-weight: 800;
  font-size: 1.1rem;
  line-height: 1.2;
}

.stat-label {
  display: block;
  font-size: 0.65rem;
  text-transform: uppercase;
  font-weight: 700;
  color: var(--text-muted);
  margin-top: 2px;
}

/* Utilities */
.title-text {
  color: var(--color-text);
}

.text-muted-custom {
  color: var(--text-muted);
}

.border-bottom-custom {
  border-bottom: 1px solid var(--border-color);
}

.bg-input {
  background-color: var(--input-bg);
}

.animate-slide-down {
  animation: slideDown 0.5s ease-out;
}

/* -----> start skeleton block */
.skeleton-item {
  background: var(--input-bg);
  background: linear-gradient(90deg,
      var(--input-bg) 25%,
      var(--border-color) 50%,
      var(--input-bg) 75%);
  background-size: 200% 100%;
  animation: skeleton-shimmer 1.5s infinite linear;
  border-radius: 4px;
}

@keyframes skeleton-shimmer {
  0% {
    background-position: 200% 0;
  }

  100% {
    background-position: -200% 0;
  }
}

.avatar-wrapper .skeleton-item {
  border-radius: 50%;
  width: 100%;
  height: 100%;
}

/* -----> end skeleton block */

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
