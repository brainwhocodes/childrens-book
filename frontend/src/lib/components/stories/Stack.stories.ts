import type { Meta, StoryObj } from '@storybook/svelte';
import StoryRenderer from '../../stories/StoryRenderer.svelte';
import { componentDefaults, namedSlots } from '../../stories/fixtures';
import Stack from './Stack.svelte';

const defaults = componentDefaults['Stack'] ?? {};
const slotContent = namedSlots['Stack'] ?? '';

const render = (args: Record<string, unknown>) => ({
  Component: StoryRenderer,
  props: {
    storyComponent: Stack,
    storyProps: args,
    slotContent
  }
});

const mergeClass = (args: Record<string, unknown>, variationClass: string) => {
  const baseClass = typeof args.class === 'string' ? args.class : '';
  const merged = [baseClass, variationClass].filter(Boolean).join(' ');
  const unique = merged
    .split(/\s+/)
    .filter((value, index, self) => value && self.indexOf(value) === index)
    .join(' ');
  return unique || undefined;
};

export default {
  title: 'DaisyUI/Components/Layout/Stack',
  id: 'components-stack',
  component: Stack,
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof Stack>;

export const Default: StoryObj = {
  name: 'Default',
  render,
  args: {
    ...(defaults as Record<string, unknown>)
  }
};

export const Playground: StoryObj = {
  name: 'Playground',
  render,
  args: {
    ...(defaults as Record<string, unknown>)
  }
};

export const ModifierStackTop: StoryObj = {
  name: 'Modifier: Stack Top',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'stack-top' )
  }
};

export const ModifierStackBottom: StoryObj = {
  name: 'Modifier: Stack Bottom',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'stack-bottom' )
  }
};

export const ModifierStackStart: StoryObj = {
  name: 'Modifier: Stack Start',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'stack-start' )
  }
};

export const ModifierStackEnd: StoryObj = {
  name: 'Modifier: Stack End',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'stack-end' )
  }
};

