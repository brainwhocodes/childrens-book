import type { Meta, StoryObj } from '@storybook/svelte';
import { componentDefaults, createSlotSnippet, namedSlots } from '../../stories/fixtures';
import HelpTooltip from '../HelpTooltip.svelte';

const componentDefaultsForStory = componentDefaults['HelpTooltip'] ?? {};
const namedSlot = namedSlots['HelpTooltip'];
const shouldApplySlot = typeof namedSlot === 'string' && namedSlot.trim().length > 0;
const hasChildrenDefault = Object.prototype.hasOwnProperty.call(componentDefaultsForStory, 'children');

const defaults = {
  ...componentDefaultsForStory,
  ...(shouldApplySlot && !hasChildrenDefault ? { children: createSlotSnippet(namedSlot) } : {})
};

const render = (args: Record<string, unknown>) => ({
  Component: HelpTooltip,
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
  title: 'DaisyUI/Collections/Utility/HelpTooltip',
  id: 'collections-helptooltip',
  component: HelpTooltip,
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof HelpTooltip>;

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

