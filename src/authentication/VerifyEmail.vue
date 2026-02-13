<template>
  <div>
    <BaseAuthForm :title="$t('auth.confirm_otp_title')" :subtitle="$t('auth.confirm_otp_subtitle')"
      :buttonText="$t('auth.btn_confirm')" :loading="auth.isverifyOptLoding" :disabled="auth.isverifyOptLoding"
      @submit="handleVerifyOTP">
      <template #fields>
        <BaseInput v-model="otp" :label="'* ' + $t('auth.confirm_otp_label')"
          :placeholder="$t('auth.confirm_otp_placeholder')" @input="validateOtp" , :error="errors.otp" />
      </template>
    </BaseAuthForm>
  </div>
</template>
<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";
import { useRequiredValidator } from '@/composable/useRequiredValidator';
import { useToastNotification } from '@/utils/useToastNotification';
import { useI18n } from 'vue-i18n';

// toast
const { toastSuccess, toastFail } = useToastNotification();

const { t } = useI18n();
const auth = useAuthStore();
const router = useRouter();

const email = ref(localStorage.getItem("email"));

const otp = ref("");

const { errors, validateField } = useRequiredValidator();
const validateOtp = () => {
  if (!validateField("otp", otp.value, t('validation.otp_confirm'))) {
    return false;
  }
  if (!/^\d{6}$/.test(otp.value)) {
    errors.otp = t('validation.otp_invalid');
    return false;
  }
  errors.otp = "";
  return true;
};

const handleVerifyOTP = async () => {
  if (!validateOtp()) {
    return;
  }
  try {
    const res = await auth.verifyOtp(
      {
        email: email.value,
        code: otp.value
      }
    );
    if (res.result) {
      toastSuccess(t('auth.toast.confirm_otp_success_title'), t('auth.toast.confirm_otp_success_mss'));
      setTimeout(() => {
        router.push({ name: 'login' })
      }, 1500)
      localStorage.removeItem("email");
    }
  }
  catch (err) {
    console.log(err)
    if (err.data.details === "Invalid OTP request.") {
      toastFail(t('auth.toast.confirm_otp_fail_title'), t('auth.toast.confirm_otp_fail_mss'))
    }
  }
};
</script>
