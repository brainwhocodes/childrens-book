import type { StorybookConfig } from '@storybook/svelte';

const config: StorybookConfig = {
  stories: ['../src/lib/**/*.stories.@(js|jsx|ts|tsx|mjs|mts|svelte)'],
  addons: [
    '@storybook/addon-essentials',
    '@storybook/addon-interactions',
    '@storybook/addon-a11y',
    '@chromatic-com/storybook'
  ],
  framework: {
    name: '@storybook/svelte-vite',
    options: {}
  },
  docs: {},
  staticDirs: ['../public']
};

export default config;
