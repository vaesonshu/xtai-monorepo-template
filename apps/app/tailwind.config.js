const shared = require('../../packages/ui-native/tailwind.config.js');

/** @type {import('tailwindcss').Config} */
module.exports = {
  ...shared,
  content: [
    './index.js',
    './src/**/*.{js,jsx,ts,tsx}',
    '../../packages/ui-native/src/**/*.{js,jsx,ts,tsx}',
  ],
};
