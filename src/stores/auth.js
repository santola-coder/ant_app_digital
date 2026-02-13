
import api from "@/api/api";
import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const useAuthStore = defineStore("auth", () => {

  /* =======================
   * STATE
   * ======================= */

  // Auth data
  const authToken = ref(localStorage.getItem("token"));
  const currentUser = ref(null);
  const userProfile = ref(null);

  // State UI
  const isLoginLoading = ref(false);
  const isRegisterLoading = ref(false);
  const isOtpLoading = ref(false);
  const isverifyOptLoding = ref(false);
  const isLogoutLoading = ref(false);
  const isForgetPassLoading = ref(false);
  const isResetPassLoading = ref(false)
  const isGetProfileLoading = ref(false);

  // =====> User is authenticated only if token & user exist
  const isAuthenticated = computed(() => {
    return (!!authToken.value && !!currentUser.value?.id);
  });


  // =====> Save auth data to localStorage
  const saveAuthToStorage = (token, user) => {
    authToken.value = token;
    currentUser.value = user;

    localStorage.setItem("token", token);
    localStorage.setItem("userData", JSON.stringify(user));
  };

  // =====> clear auth
  const clearAuth = () => {
    authToken.value = null;
    currentUser.value = null;

    localStorage.removeItem("token");
    localStorage.removeItem("userData");
  };

  // =====> Login user and store auth data
  const login = async (payload) => {
    try {
      isLoginLoading.value = true;

      const response = await api.post("/auth/login", payload);
      const { token, user } = response.data.data;

      saveAuthToStorage(token, user);
      return response.data;
    }
    catch (error) {
      throw error.response;
    }
    finally {
      isLoginLoading.value = false;
    }
  };

  // =====> Register new user
  const register = async (payload) => {
    try {
      isRegisterLoading.value = true;
      const response = await api.post("/auth/register", payload);
      return response.data.result;
    }
    catch (error) {
      throw error.response;
    } finally {
      isRegisterLoading.value = false;
    }
  };

  const getProfile = async () => {
    try {
      isGetProfileLoading.value = true;
      const res = await api.get(`/auth/profile`);
      userProfile.value = res.data.data;
    }
    finally {
      isGetProfileLoading.value = false;
    }
  }

  // =====> Logout user and clear auth data
  const logout = async () => {
    try {
      isLogoutLoading.value = true;
      const res = await api.delete("/auth/logout");
      clearAuth();
      return res.data;
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      isLogoutLoading.value = false;
    }
  };

  // =====> Load auth data from localStorage (used for route guards)
  const loadUserFromStorage = () => {
    const storedToken = localStorage.getItem("token");
    const storedUser = localStorage.getItem("userData");

    if (storedToken && storedUser) {
      authToken.value = storedToken;
      currentUser.value = JSON.parse(storedUser);
    }
  };

  // =====> Send OTP to email 
  const sendOtp = async (payload) => {
    try {
      isOtpLoading.value = true;
      const res = await api.post(`/otp/send`, payload);
      return res.data;
    } catch (err) {
      throw err.response;
    }
    finally {
      isOtpLoading.value = false;
    }
  };

  // =====> verify OTP
  const verifyOtp = async (payload) => {
    try {
      isverifyOptLoding.value = true;
      const res = await api.post("/otp/verify", payload);
      return res.data;
    }
    catch (err) {
      throw err.response;
    } finally {
      isverifyOptLoding.value = false;
    }
  };

  // =====> forgetpassword
  const forgetPassword = async (email) => {
    try {
      isForgetPassLoading.value = true;
      const res = await api.post("/auth/forget-password", {
        email: email,
      });
      return res.data;
    }
    catch (err) {
      throw err.response;
    }
    finally {
      isForgetPassLoading.value = false;
    }
  };

  // =====>  Resetpassword 
  const resetPassword = async (payload) => {
    try {
      isResetPassLoading.value = true;
      const res = await api.post("/auth/reset-password", payload);
      return res.data;
    }
    catch (err) {
      throw err.response;
    } finally {
      isResetPassLoading.value = false;
    }
  };

  return {
    authToken,
    currentUser,
    userProfile,

    isAuthenticated,

    login,
    register,
    logout,
    clearAuth,
    loadUserFromStorage,
    sendOtp,
    verifyOtp,
    forgetPassword,
    resetPassword,
    getProfile,
    // loading flags
    isLoginLoading,
    isRegisterLoading,
    isOtpLoading,
    isLogoutLoading,
    isForgetPassLoading,
    isResetPassLoading,
    isGetProfileLoading,
    isverifyOptLoding
  };
});