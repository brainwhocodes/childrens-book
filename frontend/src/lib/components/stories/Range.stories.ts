import type { Meta, StoryObj } from '@storybook/svelte';
import { componentDefaults, createSlotSnippet, namedSlots } from '../../stories/fixtures';
import Range from '../Range.svelte';

const componentDefaultsForStory = componentDefaults['Range'] ?? {};
const namedSlot = namedSlots['Range'];
const shouldApplySlot = typeof namedSlot === 'string' && namedSlot.trim().length > 0;
const hasChildrenDefault = Object.prototype.hasOwnProperty.call(componentDefaultsForStory, 'children');

const defaults = {
  ...componentDefaultsForStory,
  ...(shouldApplySlot && !hasChildrenDefault ? { children: createSlotSnippet(namedSlot) } : {})
};

const render = (args: Record<string, unknown>) => ({
  Component: Range,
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
  title: 'DaisyUI/Components/Form controls/Range',
  id: 'components-range',
  component: Range,
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof Range>;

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

export const ColorRangeNeutral: StoryObj = {
  name: 'Color: Range Neutral',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'range-neutral' )
  }
};

export const ColorRangePrimary: StoryObj = {
  name: 'Color: Range Primary',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'range-primary' )
  }
};

export const ColorRangeSecondary: StoryObj = {
  name: 'Color: Range Secondary',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'range-secondary' )
  }
};

export const ColorRangeAccent: StoryObj = {
  name: 'Color: Range Accent',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'range-accent' )
  }
};

export const ColorRangeSuccess: StoryObj = {
  name: 'Color: Range Success',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'range-success' )
  }
};

export const ColorRangeWarning: StoryObj = {
  name: 'Color: Range Warning',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'range-warning' )
  }
};

export const ColorRangeInfo: StoryObj = {
  name: 'Color: Range Info',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'range-info' )
  }
};

export const ColorRangeError: StoryObj = {
  name: 'Color: Range Error',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'range-error' )
  }
};

export const SizeRangeXs: StoryObj = {
  name: 'Size: Range Xs',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'range-xs' )
  }
};

export const SizeRangeSm: StoryObj = {
  name: 'Size: Range Sm',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'range-sm' )
  }
};

export const SizeRangeMd: StoryObj = {
  name: 'Size: Range Md',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'range-md' )
  }
};

export const SizeRangeLg: StoryObj = {
  name: 'Size: Range Lg',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'range-lg' )
  }
};

export const SizeRangeXl: StoryObj = {
  name: 'Size: Range Xl',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'range-xl' )
  }
};

export const CombinedShowcase: StoryObj = {
  name: 'Combined Showcase',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'range-neutral range-xs' )
  }
};
