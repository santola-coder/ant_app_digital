<template>
    <div class="auth-wrapper">
        <div class="blob-1"></div>
        <div class="blob-2"></div>

        <div class="container d-flex justify-content-center align-items-center min-vh-100 py-4">
            <div class="row g-0 auth-card shadow-2 overflow-hidden w-100">

                <div
                    class="col-lg-6 info-section p-5 text-white d-none d-lg-flex flex-column justify-content-between position-relative">
                    <div class="pattern-overlay"></div>

                    <div class="position-relative z-1 text-center mt-3">
                        <div class="typing-animation-box mb-3">
                            <span class="typewriter">{{ $t('auth_layout.typing_text') }}</span>
                        </div>
                        <h3 class="fw-bold mb-3 display-6">{{ $t('auth_layout.hero_title') }}</h3>
                        <p class="mb-0 opacity-75 fw-light fs-6">
                            {{ $t('auth_layout.hero_desc') }}
                        </p>
                    </div>

                    <div class="image-container text-center my-4 position-relative z-1">
                        <img src="https://img.freepik.com/free-vector/flat-creativity-concept-illustration_52683-64279.jpg"
                            alt="Typing Skills" class="img-fluid floating-img rounded-4">
                    </div>

                    <div class="row text-center position-relative z-1 bg-white-10 rounded-4 p-3 g-2 mb-3">
                        <div class="col-4">
                            <h5 class="fw-black mb-0">1k+</h5>
                            <small class="text-white-50 xs-text">{{ $t('auth_layout.stats.students') }}</small>
                        </div>
                        <div class="col-4 border-start border-end border-white-10">
                            <h5 class="fw-black mb-0">65+</h5>
                            <small class="text-white-50 xs-text">{{ $t('auth_layout.stats.avg_wpm') }}</small>
                        </div>
                        <div class="col-4">
                            <h5 class="fw-black mb-0">99%</h5>
                            <small class="text-white-50 xs-text">{{ $t('auth_layout.stats.accuracy') }}</small>
                        </div>
                    </div>
                </div>

                <div class="col-12 col-lg-6 glass-effect p-4 p-md-5 position-relative z-2">
                    <base-auth-form-left-side :buttonText="$t('header.login')" :title="$t('auth.login_title')"
                        :subtitle="$t('auth.login_subtitle')" :loading="authStore.isLoginLoading" @submit="handleLogin">
                        <template #fields>
                            <base-input :label="'* ' + $t('contact.label_email')"
                                :placeholder="$t('auth.placeholder_email')" id="email" v-model="email"
                                @input="validateEmail" :error="errors.email" class="mb-3" />

                            <div class="mb-3">
                                <base-input-pass :label="'* ' + $t('auth.password')"
                                    :placeholder="$t('auth.placeholder_pass')" id="password" v-model="password"
                                    @statusPass="isShowPassword = !isShowPassword" :isShowPassword="isShowPassword"
                                    @input="validatePass" :error="errors.password"
                                    :type="!isShowPassword ? 'password' : 'text'" />
                            </div>

                            <div class="text-end mb-2">
                                <router-link :to="{ name: 'forget.password' }"
                                    class="text-decoration-none small text-primary fw-bold">
                                    <span>{{ $t('auth.forget_pass') }}</span>
                                </router-link>
                            </div>
                        </template>

                        <template #footer>
                            <div class="d-flex align-items-center justify-content-center">
                                <p class="form-label me-2 mb-0">{{ $t('auth.no_account') }}</p>
                                <router-link to="/register" class="text-decoration-none highlight-link">
                                    <span>{{ $t('header.register') }}</span>
                                </router-link>
                            </div>
                        </template>
                    </base-auth-form-left-side>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router';
import { useRequiredValidator } from '@/composable/useRequiredValidator';
import { useEmailValidator } from '@/composable/useEmailValidator';
import { useToastNotification } from '@/utils/useToastNotification';
import { useI18n } from 'vue-i18n';

const { t } = useI18n();
const { errors, validateField } = useRequiredValidator();
const { validateEmail: checkEmail } = useEmailValidator();
const { toastSuccess, toastFail } = useToastNotification();
const authStore = useAuthStore();
const router = useRouter();

const isShowPassword = ref(false);
const email = ref('');
const password = ref('');

const validatePass = () => {
    return validateField("password", password.value, t('validation.pass_required'));
};

const validateEmail = () => {
    const result = checkEmail(email.value);
    errors.email = result.message;
    return result.isValid;
}

const validateForm = () => {
    let isValid = true;
    if (!validateEmail()) isValid = false;
    if (!validatePass()) isValid = false;
    return isValid;
};

const handleLogin = async () => {

    if (!validateForm()) return;

    try {
        var res = await authStore.login({ email: email.value, password: password.value });
        if (res) {
            toastSuccess(t('auth.toast.login_success_title'), t('auth.toast.login_success_mss'));
            setTimeout(() => { router.push({ name: 'home' }) }, 1500)
        }
    }
    catch (err) {
        if (err.data.message === 'Invalid email or password.') {
            toastFail(t('auth.toast.login_fail'), t('auth.toast.login_fail_mss'));
        }
    }
}
</script>

<style scoped>
/* --- Layout Styles --- */
.auth-wrapper {
    background-color: var(--color-bg);
    position: relative;
    width: 100%;
    min-height: 100vh;
    overflow-x: hidden;
}

.z-2 {
    z-index: 2;
}

.z-1 {
    z-index: 1;
}

.blob-1,
.blob-2 {
    position: absolute;
    width: 400px;
    height: 400px;
    background: var(--color-primary);
    filter: blur(80px);
    border-radius: 50%;
    z-index: 0;
    opacity: 0.15;
    pointer-events: none;
}

.blob-1 {
    top: -100px;
    left: -100px;
}

.blob-2 {
    bottom: -100px;
    right: -100px;
    background: var(--color-primary-light);
}

.auth-card {
    max-width: 1000px;
    border-radius: 28px;
    border: 1px solid var(--border-color);
    background: var(--card-bg);
    box-shadow: var(--card-shadow);
    margin: 0 auto;
}

.glass-effect {
    background: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(10px);
}

[data-theme="dark"] .glass-effect {
    background: rgba(17, 37, 42, 0.95);
}

.info-section {
    background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
}

.pattern-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: radial-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px);
    background-size: 20px 20px;
}

.bg-white-10 {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(5px);
}

.border-white-10 {
    border-color: rgba(255, 255, 255, 0.2) !important;
}

/* Animations */
.floating-img {
    animation: float 6s ease-in-out infinite;
    max-height: 200px;
    object-fit: cover;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.15);
}

@keyframes float {

    0%,
    100% {
        transform: translateY(0px);
    }

    50% {
        transform: translateY(-15px);
    }
}

.typewriter {
    font-family: monospace;
    overflow: hidden;
    border-right: .15em solid white;
    white-space: nowrap;
    margin: 0 auto;
    letter-spacing: .15em;
    animation: typing 3.5s steps(30, end), blink-caret .5s step-end infinite;
}

@keyframes typing {
    from {
        width: 0
    }

    to {
        width: 100%
    }
}

@keyframes blink-caret {

    from,
    to {
        border-color: transparent
    }

    50% {
        border-color: white
    }
}

.highlight-link {
    color: var(--color-primary);
    font-weight: 700;
    margin-left: 5px;
}

.highlight-link:hover {
    text-decoration: underline;
}

.xs-text {
    font-size: 0.7rem;
    text-transform: uppercase;
    letter-spacing: 1px;
}

/* Mobile */
@media (max-width: 991px) {
    .auth-card {
        width: 100% !important;
        border-radius: 20px;
    }
}

@media (max-width: 768px) {
    .container {
        padding: 1rem;
    }

    .auth-card {
        border: none;
        box-shadow: none;
        background: transparent;
    }

    .glass-effect {
        background: var(--card-bg);
        border-radius: 24px;
        box-shadow: var(--card-shadow);
    }
}
</style>