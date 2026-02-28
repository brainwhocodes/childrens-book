import type { Meta, StoryObj } from '@storybook/svelte';
import StoryRenderer from '../../stories/StoryRenderer.svelte';
import { componentDefaults, namedSlots } from '../../stories/fixtures';
import TextareaField from './TextareaField.svelte';

const defaults = componentDefaults['TextareaField'] ?? {};
const slotContent = namedSlots['TextareaField'] ?? '';

const render = (args: Record<string, unknown>) => ({
  Component: StoryRenderer,
  props: {
    storyComponent: TextareaField,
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
  title: 'DaisyUI/Collections/Form controls/TextareaField',
  id: 'collections-textareafield',
  component: TextareaField,
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof TextareaField>;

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


