<template>
  <BaseAuthForm :title="$t('auth.forget_title')" :subtitle="$t('auth.forget_subtitle')"
    :button-text="$t('auth.btn_continue')" :loading="auth.isForgetPassLoading" @submit="handleForgetPassword">
    <template #fields>
      <BaseInput v-model="email" type="email" :placeholder="$t('auth.placeholder_enter_email')"
        :label="'*' + $t('auth.label_email_short')" @input="validateEmail" :error="errors.email" />
    </template>
  </BaseAuthForm>
</template>

<script setup>
import { ref } from "vue";
import { useAuthStore } from "@/stores/auth";
import { useEmailValidator } from '@/composable/useEmailValidator';
import { useRequiredValidator } from "@/composable/useRequiredValidator";
import { useToastNotification } from "@/utils/useToastNotification"


// validation
const { errors } = useRequiredValidator();
const { validateEmail: checkEmail } = useEmailValidator();
const validateEmail = () => {
  const result = checkEmail(email.value);
  errors.email = result.message;
  return result.isValid;
}

// toast notification
const { toastSuccess, toastFail } = useToastNotification();

// state logic
const auth = useAuthStore();
const email = ref('');

const handleForgetPassword = async () => {
  if (!validateEmail()) {
    return;
  }
  try {
    const data = await auth.forgetPassword(email.value);
    if (data.result) {
      toastSuccess("Request success.", "Please check message in " + email.value);
    }
  } catch (err) {
    if (err && err.data) {
      toastFail("Request fail.", err.data.details)
    }
  }
};
</script>