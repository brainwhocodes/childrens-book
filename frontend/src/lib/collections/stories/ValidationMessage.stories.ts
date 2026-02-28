import type { Meta, StoryObj } from '@storybook/svelte';
import StoryRenderer from '../../stories/StoryRenderer.svelte';
import { componentDefaults, namedSlots } from '../../stories/fixtures';
import ValidationMessage from './ValidationMessage.svelte';

const defaults = componentDefaults['ValidationMessage'] ?? {};
const slotContent = namedSlots['ValidationMessage'] ?? '';

const render = (args: Record<string, unknown>) => ({
  Component: StoryRenderer,
  props: {
    storyComponent: ValidationMessage,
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
  title: 'DaisyUI/Collections/Form controls/ValidationMessage',
  id: 'collections-validationmessage',
  component: ValidationMessage,
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof ValidationMessage>;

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


