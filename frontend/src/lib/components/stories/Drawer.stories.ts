import type { Meta, StoryObj } from '@storybook/svelte';
import { componentDefaults, createSlotSnippet, namedSlots } from '../../stories/fixtures';
import Drawer from '../Drawer.svelte';

const componentDefaultsForStory = componentDefaults['Drawer'] ?? {};
const namedSlot = namedSlots['Drawer'];
const shouldApplySlot = typeof namedSlot === 'string' && namedSlot.trim().length > 0;
const hasChildrenDefault = Object.prototype.hasOwnProperty.call(componentDefaultsForStory, 'children');

const defaults = {
  ...componentDefaultsForStory,
  ...(shouldApplySlot && !hasChildrenDefault ? { children: createSlotSnippet(namedSlot) } : {})
};

const render = (args: Record<string, unknown>) => ({
  Component: Drawer,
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
  title: 'DaisyUI/Components/Overlays/Drawer',
  id: 'components-drawer',
  component: Drawer,
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof Drawer>;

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

export const PlacementDrawerEnd: StoryObj = {
  name: 'Placement: Drawer End',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'drawer-end' )
  }
};

export const ModifierDrawerOpen: StoryObj = {
  name: 'Modifier: Drawer Open',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'drawer-open' )
  }
};

export const CombinedShowcase: StoryObj = {
  name: 'Combined Showcase',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'drawer-end drawer-open' )
  }
};
