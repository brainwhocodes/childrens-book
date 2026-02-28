import type { Preview } from '@storybook/svelte';
import '../src/app.css';

const preview: Preview = {
  parameters: {
    controls: {
      expanded: true,
      matchers: {
        color: /(background|color|accent|primary|secondary|neutral|info|success|warning|error)/i
      }
    },
    docs: {
      story: { inline: true },
      canvas: { sourceState: 'shown' }
    },
    options: {
      storySort: {
        order: ['Collections', 'Components']
      }
    }
  }
};

export default preview;
