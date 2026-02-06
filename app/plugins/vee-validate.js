import { Form, Field, FieldArray, ErrorMessage, defineRule  } from 'vee-validate';
import { required, email, min } from '@vee-validate/rules';

defineRule('required', required);
defineRule('email', email);
defineRule('min', (value, [limit], ctx) => {
    if (value.length > limit) {
        return true;
    }
    return `${ctx.field} is too short (<${limit} characters)`;
});

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.component('VeeForm', Form);
  nuxtApp.vueApp.component('VeeField', Field);
  nuxtApp.vueApp.component('VeeFieldArray', FieldArray);
  nuxtApp.vueApp.component('VeeErrorMessage', ErrorMessage);
});