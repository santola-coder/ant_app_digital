import { useI18n } from 'vue-i18n';

export function useEmailValidator() {
  const { t } = useI18n(); // Get translation function

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validateEmail = (email) => {
    if (!email) {
      return {
        isValid: false,
        message: t('validation.email_required')
      };
    }

    if (!emailRegex.test(email)) {
      return {
        isValid: false,
        message: t('validation.email_format'),
      };
    }
    return { isValid: true, message: "" };
  };

  return {
    validateEmail,
  };
}