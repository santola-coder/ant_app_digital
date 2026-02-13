<template>
  <div>
    <BaseAuthForm :title="$t('auth.change_password_title')" :subtitle="$t('auth.change_password_subtitle')"
      :button-text="$t('auth.confirm_btn')" :loading="auth.isResetPassLoading" @submit="handleResetPassword">
      <template #fields>
        <base-input-pass :type="isShowPassword ? 'text' : 'password'" v-model="newPassword"
          :placeholder="$t('auth.new_password_placeholder')" :label="$t('auth.new_password_label')"
          autocomplete="new-password" @input="validatePassword" :error="errors.newPassword"
          :isShowPassword="isShowPassword" @statusPass="isShowPassword = !isShowPassword" />
      </template>
    </BaseAuthForm>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";
import { useRequiredValidator } from "@/composable/useRequiredValidator";
import { usePasswordValidator } from "@/composable/usePasswordValidator";
import { useToastNotification } from "@/utils/useToastNotification";
import { useI18n } from "vue-i18n"; // 1. Import i18n

const { t } = useI18n(); // 2. Init translation function

// validation
const { errors } = useRequiredValidator();
const { validatePassword: checkPassword } = usePasswordValidator();
const validatePassword = () => {
  const result = checkPassword(newPassword.value);
  errors.newPassword = result.message;
  return result.isValid;
}

// toast notification
const { toastSuccess, toastFail } = useToastNotification();

// user route, router, store
const route = useRoute();
const router = useRouter();
const auth = useAuthStore();

// stat logic
const newPassword = ref("");
const isShowPassword = ref(false);

const handleResetPassword = async () => {
  const token = route.query.token;
  if (!validatePassword()) {
    return;
  }

  try {
    const res = await auth.resetPassword({
      token: token,
      newPassword: newPassword.value
    });

    if (res.result) {
      // Updated: Use t() for toast messages
      toastSuccess(t('auth.toast.reset_success'), t('auth.toast.reset_success_desc'));
      setTimeout(() => {
        router.push({ name: "login" });
      }, 1500)
    }
  } catch (err) {
    if (err) {
      toastFail(t('auth.toast.reset_fail'), err.data.details)
    }
  }
};
</script>