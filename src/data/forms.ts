import type { Field } from '../components/ui/Form.astro';

/** Form names read "<Something> Form": they appear in the lead email and in D1. Keep in sync with REQUIRED in worker/index.js. */
export const contactForm: { formName: string; fields: Field[] } = {
  formName: 'Contact Us Form',
  fields: [
    { name: 'name', label: 'Name', placeholder: 'Name*', required: true, half: true, autocomplete: 'name' },
    { name: 'email', label: 'Email', type: 'email', placeholder: 'Email*', required: true, half: true, autocomplete: 'email' },
    { name: 'phone', label: 'Phone', type: 'tel', placeholder: 'Phone', autocomplete: 'tel' },
    { name: 'message', label: 'Message', type: 'textarea', placeholder: 'Enter your message here.*', required: true },
  ],
};
