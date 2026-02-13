import { toast } from 'vue3-toastify';
import { h } from 'vue';

export function useToastNotification() {

  const toastSuccess = (title, subtext) => {
    toast.success(
      h('div', [
        h('h6', { style: 'margin: 0; font-weight: bold; font-family: "poppins", "Kantumruy-Pro", sans-serif !important;' }, title),
        h('span', subtext)
      ]),
      {
        icon: true,
        position: 'bottom-right'
      }
    );
  };

  const toastFail = (title, subtext) => {
    toast.error(
      h('div', [
        h('h6', { style: 'margin: 0; font-weight: bold; font-family: "poppins", "Kantumruy-Pro", sans-serif !important;' }, title),
        h('span', subtext)
      ]),
      {
        icon: true,
        className: 'custom-toast-error',
        position: 'bottom-right'
      }
    );
  };

  return { toastSuccess, toastFail };
}
