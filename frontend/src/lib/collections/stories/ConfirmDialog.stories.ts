import type { Meta, StoryObj } from '@storybook/svelte';
import StoryRenderer from '../../stories/StoryRenderer.svelte';
import { componentDefaults, namedSlots } from '../../stories/fixtures';
import ConfirmDialog from './ConfirmDialog.svelte';

const defaults = componentDefaults['ConfirmDialog'] ?? {};
const slotContent = namedSlots['ConfirmDialog'] ?? '';

const render = (args: Record<string, unknown>) => ({
  Component: StoryRenderer,
  props: {
    storyComponent: ConfirmDialog,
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
  title: 'DaisyUI/Collections/Overlays/ConfirmDialog',
  id: 'collections-confirmdialog',
  component: ConfirmDialog,
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof ConfirmDialog>;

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


