<template>
  <div>
    <BaseAuthForm :title="$t('auth.send_otp_title')" :subtitle="$t('auth.send_otp_subtitle')"
      :buttonText="$t('auth.btn_confirm')" :loading="auth.isOtpLoading" @submit="handleSendOTP">
      <template #fields>
        <base-input v-model="email" :label="'* ' + $t('contact.label_email')" id="Email Address"
          :placeholder="$t('auth.placeholder_email')" @input="validateEmail" :error="errors.email" />
      </template>
    </BaseAuthForm>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";
import { ref } from "vue";
import { useEmailValidator } from "@/composable/useEmailValidator";
import { useRequiredValidator } from "@/composable/useRequiredValidator";
// use toast
import { useToastNotification } from "@/utils/useToastNotification";
const { toastSuccess, toastFail } = useToastNotification();
import { useI18n } from 'vue-i18n';

const { t } = useI18n();
// use store
const auth = useAuthStore();
// use router
const router = useRouter();
// state logic
let email = ref('')

// validation
const { errors } = useRequiredValidator()
const { validateEmail: checkEmail } = useEmailValidator();
const validateEmail = () => {
  const result = checkEmail(email.value);
  errors.email = result.message;
  return result.isValid;
}
const handleSendOTP = async () => {
  if (!validateEmail()) {
    return;
  }
  try {
    localStorage.setItem("email", email.value);
    const res = await auth.sendOtp({
      email: email.value
    });
    if (res.result) {
      toastSuccess(t('auth.toast.send_otp_success_title'), t('auth.toast.send_otp_success_mss'));
      setTimeout(() => {
        router.push({ name: 'verify.opt' })
      }, 1500);
    }
  } catch (err) {
    console.log(err);
    if (err.data.details === "Email already verified.") {
      toastFail(t('auth.toast.send_otp_fail_title'), t('auth.toast.send_otp_fail_mss_exite'));
    }
    if (err.data.message === "User was not found.") {
      toastFail(t('auth.toast.send_otp_fail_title'), t('auth.toast.send_otp_fail_mss_not_found'));
    }
  }
};
</script>