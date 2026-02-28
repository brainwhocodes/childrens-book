import type { Meta, StoryObj } from '@storybook/svelte';
import { componentDefaults, createSlotSnippet, namedSlots } from '../../stories/fixtures';
import PresenceBadge from '../PresenceBadge.svelte';

const componentDefaultsForStory = componentDefaults['PresenceBadge'] ?? {};
const namedSlot = namedSlots['PresenceBadge'];
const shouldApplySlot = typeof namedSlot === 'string' && namedSlot.trim().length > 0;
const hasChildrenDefault = Object.prototype.hasOwnProperty.call(componentDefaultsForStory, 'children');

const defaults = {
  ...componentDefaultsForStory,
  ...(shouldApplySlot && !hasChildrenDefault ? { children: createSlotSnippet(namedSlot) } : {})
};

const render = (args: Record<string, unknown>) => ({
  Component: PresenceBadge,
  props: args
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
  title: 'DaisyUI/Collections/Data display/PresenceBadge',
  id: 'collections-presencebadge',
  component: PresenceBadge,
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof PresenceBadge>;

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

