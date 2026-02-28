import type { Meta, StoryObj } from '@storybook/svelte';
import { componentDefaults, createSlotSnippet, namedSlots } from '../../stories/fixtures';
import Kbd from '../Kbd.svelte';

const componentDefaultsForStory = componentDefaults['Kbd'] ?? {};
const namedSlot = namedSlots['Kbd'];
const shouldApplySlot = typeof namedSlot === 'string' && namedSlot.trim().length > 0;
const hasChildrenDefault = Object.prototype.hasOwnProperty.call(componentDefaultsForStory, 'children');

const defaults = {
  ...componentDefaultsForStory,
  ...(shouldApplySlot && !hasChildrenDefault ? { children: createSlotSnippet(namedSlot) } : {})
};

const render = (args: Record<string, unknown>) => ({
  Component: Kbd,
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
  title: 'DaisyUI/Components/Utility/Kbd',
  id: 'components-kbd',
  component: Kbd,
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof Kbd>;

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

export const SizeKbdXs: StoryObj = {
  name: 'Size: Kbd Xs',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'kbd-xs' )
  }
};

export const SizeKbdSm: StoryObj = {
  name: 'Size: Kbd Sm',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'kbd-sm' )
  }
};

export const SizeKbdMd: StoryObj = {
  name: 'Size: Kbd Md',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'kbd-md' )
  }
};

export const SizeKbdLg: StoryObj = {
  name: 'Size: Kbd Lg',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'kbd-lg' )
  }
};

export const SizeKbdXl: StoryObj = {
  name: 'Size: Kbd Xl',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'kbd-xl' )
  }
};
