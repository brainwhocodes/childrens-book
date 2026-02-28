import type { Meta, StoryObj } from '@storybook/svelte';
import { componentDefaults, createSlotSnippet, namedSlots } from '../../stories/fixtures';
import Toast from '../Toast.svelte';

const componentDefaultsForStory = componentDefaults['Toast'] ?? {};
const namedSlot = namedSlots['Toast'];
const shouldApplySlot = typeof namedSlot === 'string' && namedSlot.trim().length > 0;
const hasChildrenDefault = Object.prototype.hasOwnProperty.call(componentDefaultsForStory, 'children');

const defaults = {
  ...componentDefaultsForStory,
  ...(shouldApplySlot && !hasChildrenDefault ? { children: createSlotSnippet(namedSlot) } : {})
};

const render = (args: Record<string, unknown>) => ({
  Component: Toast,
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
  title: 'DaisyUI/Components/Feedback/Toast',
  id: 'components-toast',
  component: Toast,
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof Toast>;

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

export const PlacementToastStart: StoryObj = {
  name: 'Placement: Toast Start',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'toast-start' )
  }
};

export const PlacementToastCenter: StoryObj = {
  name: 'Placement: Toast Center',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'toast-center' )
  }
};

export const PlacementToastEnd: StoryObj = {
  name: 'Placement: Toast End',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'toast-end' )
  }
};

export const PlacementToastTop: StoryObj = {
  name: 'Placement: Toast Top',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'toast-top' )
  }
};

export const PlacementToastMiddle: StoryObj = {
  name: 'Placement: Toast Middle',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'toast-middle' )
  }
};

export const PlacementToastBottom: StoryObj = {
  name: 'Placement: Toast Bottom',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'toast-bottom' )
  }
};
