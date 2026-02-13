import { useI18n } from 'vue-i18n';

export function usePasswordValidator() {
  const { t } = useI18n();

  const PASSWORD_PATTERN = /^(?=.*[a-zA-Z])(?=.*[0-9]).{6,}$/;

  const validatePassword = (password) => {
    if (!password) {
      return { isValid: false, message: t('validation.pass_required') };
    }
    if (password.length < 6) {
      return { isValid: false, message: t('validation.pass_length') };
    }
    if (!/[a-zA-Z]/.test(password)) {
      return { isValid: false, message: t('validation.pass_letter') };
    }
    if (!/[0-9]/.test(password)) {
      return { isValid: false, message: t('validation.pass_number') };
    }
    return { isValid: true, message: "" };
  };

  const validatePasswordMatch = (password, confirmPassword) => {
    // 1. Check if Confirm Password is Empty
    if (!confirmPassword) {
      return {
        isValid: false,
        message: t('validation.pass_confirm_required') // Uses new message
      };
    }

    // 2. Check if they match
    if (password !== confirmPassword) {
      return {
        isValid: false,
        message: t('validation.pass_match')
      };
    }

    return { isValid: true, message: "" };
  };

  return {
    validatePassword,
    validatePasswordMatch,
    PASSWORD_PATTERN,
  };
}