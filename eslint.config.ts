/* eslint-env node */
module.exports = {
  root: true,
  extends: [
    'eslint:recommended',
    'plugin:vue/vue3-recommended',
    '@vue/eslint-config-prettier',
  ],
  rules: {
    'vue/html-self-closing': ['warn', { html: { void: 'always' } }],
    'no-console': ['warn', { allow: ['warn', 'error'] }],
  },
}
