import api from "@/api/api";
import { defineStore } from "pinia";
import { ref } from "vue";
import { useAuthStore } from "./auth";

export const useProfileStore = defineStore("profile", () => {

  const authStore = useAuthStore();

  // =====> sate 
  const isChangeEmailLoading = ref(false);
  const isDeleteProLoading = ref(false);
  const isVerifyEmailLoading = ref(false);
  const isChangePasswordLoading = ref(false);
  const isUpdateProfileLoading = ref(false);
  const isUploadAvatarLoading = ref(false);
  const isDeleteAvatarLoading = ref(false);
  const isDeleteAccountLoading = ref(false);

  // =====> change email request
  const changeEmailRequest = async (payload) => {
    try {
      isChangeEmailLoading.value = true;
      const res = await api.post(`/auth/change-email`, payload);
      return res.data;
    }
    catch (err) {
      throw err.response;
    }
    finally {
      isChangeEmailLoading.value = false;
    }
  };

  // =====> verifyEmail change
  const verifyEmail = async (payload) => {
    isVerifyEmailLoading.value = true;
    try {
      const res = await api.post(`/auth/verify-change-email`, payload);
      authStore.clearAuth();
      return res.data;
    } catch (err) {
      throw err.response;
    } finally {
      isVerifyEmailLoading.value = false;
    }
  };

  // =====> chage password
  const changePassword = async (payload) => {
    try {
      isChangePasswordLoading.value = true;
      const response = await api.put("/auth/change-password", payload);
      authStore.clearAuth();
      return response.data;
    } catch (error) {
      throw error.response;
    } finally {
      isChangePasswordLoading.value = false;
    }
  };

  // =====> Delete User Account
  const deleteAccount = async (payload) => {
    try {
      isDeleteAccountLoading.value = true;
      const res = await api.post(`/auth/delete-account`, payload);
      authStore.clearAuth();
      return res.data;
    } catch (err) {
      throw err.response;
    }
    finally {
      isDeleteAccountLoading.value = false;
    }
  };

  // =====> Update profile (Username)
  const updateProfile = async (payload) => {
    try {
      isUpdateProfileLoading.value = true;
      const res = await api.put(`/auth/profile`, payload);
      authStore.getProfile();
      return res.data;
    }
    catch (err) {
      throw err.response;
    }
    finally {
      isUpdateProfileLoading.value = false;
    }
  }

  // =====> upload avatar
  const uploadAvatar = async (file) => {
    try {
      isUploadAvatarLoading.value = true;

      let formData = new FormData();
      formData.append("avatar", file);

      const res = await api.put(`/auth/profile/avatar`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return res.data;
    }
    catch (err) {
      throw err.response;
    }
    finally {
      isUploadAvatarLoading.value = false;
    }
  }
  const uploadAvatarBase64 = async (myImage) => {
    try {
      const response = await fetch(myImage);
      const blob = await response.blob();
      const file = new File([blob], "avatar.jpg", { type: "image/jpeg" });
      return await uploadAvatar(file);
    } catch (err) {
      throw err.response;
    }
  };

  // =====> delete avatar
  const deleteAvatar = async () => {
    try {
      isDeleteAvatarLoading.value = true;
      const res = await api.delete(`/auth/profile/avatar`);
      return res.data;
    }
    catch (err) {
      throw err.response;
    } finally {
      isDeleteAvatarLoading.value = false;
      authStore.getProfile();
    }
  }

  return {
    isDeleteProLoading,
    isChangeEmailLoading,
    isVerifyEmailLoading,
    isChangePasswordLoading,
    isUpdateProfileLoading,
    isUploadAvatarLoading,
    isDeleteAvatarLoading,
    isDeleteAccountLoading,
    changeEmailRequest,
    verifyEmail,
    changePassword,
    deleteAccount,
    updateProfile,
    uploadAvatar,
    uploadAvatarBase64,
    deleteAvatar
  };
});
