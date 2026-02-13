<template>
    <div class="register-container">
        <base-auth-form :title="$t('auth.title')" :subtitle="$t('auth.subtitle')" :buttonText="$t('auth.title')"
            :loading="authStore.isRegisterLoading" @submit="handleRegister">
            <template #fields>
                <base-input :label="'* ' + $t('contact.label_name')" :placeholder="$t('auth.placeholder_name')"
                    v-model="fullName" @input="validateUsername" :error="errors.username" />

                <base-input :label="'* ' + $t('contact.label_email')" :placeholder="$t('auth.placeholder_email')"
                    v-model="email" class="mt-3" @input="validateEmail" :error="errors.email" />

                <base-input-pass :label="'* ' + $t('auth.password')" :placeholder="$t('auth.placeholder_pass')"
                    v-model="password" class="my-3" @statusPass="isPassword = !isPassword" :isShowPassword="isPassword"
                    :type="isPassword ? 'text' : 'password'" @input="validatePassword" :error="errors.password" />

                <base-input-pass :label="'* ' + $t('auth.confirm_password')"
                    :placeholder="$t('auth.placeholder_confirm')" v-model="confirmPassword"
                    @statusPass="isConfirmPass = !isConfirmPass" :isShowPassword="isConfirmPass"
                    :type="isConfirmPass ? 'text' : 'password'" @input="validatePasswordMatch"
                    :error="errors.confirmPassword" />
            </template>

            <template #footer>
                <div class="d-flex align-items-center justify-content-center">
                    <p class="form-label me-1 mb-0">{{ $t('auth.already_have') }}</p>
                    <router-link to="/login" class="text-decoration-none form-label mb-0">
                        <span>{{ $t('header.login') }}</span>
                    </router-link>
                </div>
            </template>
        </base-auth-form>
    </div>
</template>

<script setup>
import { useEmailValidator } from '@/composable/useEmailValidator';
import { usePasswordValidator } from '@/composable/usePasswordValidator';
import { useRequiredValidator } from '@/composable/useRequiredValidator';
import { useAuthStore } from '@/stores/auth';
import { useToastNotification } from '@/utils/useToastNotification';
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';
const { t } = useI18n();
// require validator
const { errors, validateField } = useRequiredValidator();
const { validateEmail: checkEmail } = useEmailValidator();
const { validatePassword: checkPassword, validatePasswordMatch: checkPasswordMatch } = usePasswordValidator();

// validation input
const validateUsername = () => {
    return validateField("username", fullName.value, t('validation.username_required'));
};

const validateEmail = () => {
    const result = checkEmail(email.value);
    errors.email = result.message;
    return result.isValid;
};


const validatePassword = () => {
    // Pass the .value of the ref
    const result = checkPassword(password.value);
    errors.password = result.message;
    return result.isValid;
};

const validatePasswordMatch = () => {
    // Pass both values
    const result = checkPasswordMatch(password.value, confirmPassword.value);
    errors.confirmPassword = result.message;
    return result.isValid;
};

const validateForm = () => {
    let isValid = true;
    if (!validateEmail()) {
        isValid = false;
    }
    if (!validateUsername()) {
        isValid = false;
    }
    if (!validatePassword()) {
        isValid = false;
    }
    if (!validatePasswordMatch()) {
        isValid = false;
    }
    return isValid;
};

const { toastSuccess, toastFail } = useToastNotification();
const authStore = useAuthStore();
const router = useRouter();

let isConfirmPass = ref(false);
let isPassword = ref(false);

let fullName = ref("");
let email = ref("");
let password = ref("");
let confirmPassword = ref("");

const handleRegister = async () => {
    if (!validateForm()) {
        return;
    }
    try {
        const res = await authStore.register({
            fullname: fullName.value,
            email: email.value,
            password: password.value,
            confirmPassword: confirmPassword.value,
        });
        if (res) {
            toastSuccess("Register success.", "Please Verify your email.");
            setTimeout(() => {
                router.push({ name: "verify.email" });
            }, 1500);
        }
    }
    catch (err) {
        console.log(err);
        if (err.data.details === "Email already verified.") {
            toastFail("Register failed.", err.data.message)
        }
    }
}
</script>