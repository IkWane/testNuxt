import { Form, Field, FieldArray, ErrorMessage, defineRule  } from 'vee-validate';
import { required, email } from '@vee-validate/rules';

defineRule('required', required);
defineRule('email', email);
defineRule('min', (value, [limit], ctx) => {
    if (value.length > limit) {
        return true;
    }
    return `${ctx.field} is too short (<${limit} characters)`;
});

defineRule('password', (value, [], ctx) => {
  let res = "";
  if (value.length < 8) {
    res += `${ctx.field} is too short (<8 characters)\n`;
  }
  let special = /[`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/;
  if (!special.test(value)) {
    res += `${ctx.field} requires a special character\n`;
  }
  let caps = /[ABCDEFGHIJKLMNOPQRSTUVWXYZ]/;
  if (!caps.test(value)) {
    res += `${ctx.field} requires an upper cased letter\n`;
  }
  let lower = /[abcdefghijklmnopqrstuvwxyz]/;
  if (!lower.test(value)) {
    res += `${ctx.field} requires a lower cased letter\n`;
  }
  let num = /[123456789]/;
  if (!num.test(value)) {
    res += `${ctx.field} requires a number`;
  }
  if (res !== "") {
    return res
  }
  return true
  
})

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.component('VeeForm', Form);
  nuxtApp.vueApp.component('VeeField', Field);
  nuxtApp.vueApp.component('VeeFieldArray', FieldArray);
  nuxtApp.vueApp.component('VeeErrorMessage', ErrorMessage);
});