import type { StorybookConfig } from '@storybook/angular';

const config: StorybookConfig = {
  "stories": [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": [
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
    "@storybook/addon-onboarding"
  ],
  "framework": "@storybook/angular",
  "staticDirs": ['../public'],
  "previewHead": (head) => `
    ${head}
    <style>
      @font-face {
        font-family: 'Inter';
        font-style: normal;
        font-weight: 100 900;
        font-display: swap;
        src: local('Inter'), url('https://rsms.me/inter/font-files/InterVariable.woff2') format('woff2');
      }
      :root {
        --font-family-base: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        --font-weight-regular: 400;
        --font-weight-medium: 500;
        --font-weight-semibold: 600;
        --color-blue: #066fd1;
        --color-azure: #4299e1;
        --color-green: #2fb344;
        --color-yellow: #f59f00;
        --color-red: #d63939;
        --color-pink: #d6336c;
        --color-blue-light: #e6f0fa;
        --color-yellow-light: #fdf5e5;
        --color-red-light: #faebeb;
        --color-green-light: #eaf7ec;
        --body-14-regular-size: 14px;
        --body-14-regular-line-height: 28px;
        --color-gray-100: #f3f4f6;
        --color-gray-200: #e5e7eb;
        --color-gray-500: #6b7280;
        --color-gray-600: #4b5563;
        --color-gray-700: #374151;
        --color-gray-800: #1f2937;
        --color-gray-950: #030712;
        --text-primary: var(--color-blue);
        --text-secondary: var(--color-gray-500);
        --text-body: var(--color-gray-800);
        --text-muted: var(--color-gray-700);
        --text-success: var(--color-green);
        --text-info: var(--color-azure);
        --text-warning: var(--color-yellow);
        --text-danger: var(--color-red);
        --background: #f5f7fb;
        --text-dark: #182433;
        --text-light: #ffffff;
        --card-border: #e6e7e9;
      }
      body {
        font-family: var(--font-family-base);
      }
    </style>
  `
};
export default config;
