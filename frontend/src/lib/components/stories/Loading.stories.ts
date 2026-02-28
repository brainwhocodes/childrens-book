import type { Meta, StoryObj } from '@storybook/svelte';
import { componentDefaults, createSlotSnippet, namedSlots } from '../../stories/fixtures';
import Loading from '../Loading.svelte';

const componentDefaultsForStory = componentDefaults['Loading'] ?? {};
const namedSlot = namedSlots['Loading'];
const shouldApplySlot = typeof namedSlot === 'string' && namedSlot.trim().length > 0;
const hasChildrenDefault = Object.prototype.hasOwnProperty.call(componentDefaultsForStory, 'children');

const defaults = {
  ...componentDefaultsForStory,
  ...(shouldApplySlot && !hasChildrenDefault ? { children: createSlotSnippet(namedSlot) } : {})
};

const render = (args: Record<string, unknown>) => ({
  Component: Loading,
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
  title: 'DaisyUI/Components/Feedback/Loading',
  id: 'components-loading',
  component: Loading,
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof Loading>;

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

export const StyleLoadingSpinner: StoryObj = {
  name: 'Style: Loading Spinner',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'loading-spinner' )
  }
};

export const StyleLoadingDots: StoryObj = {
  name: 'Style: Loading Dots',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'loading-dots' )
  }
};

export const StyleLoadingRing: StoryObj = {
  name: 'Style: Loading Ring',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'loading-ring' )
  }
};

export const StyleLoadingBall: StoryObj = {
  name: 'Style: Loading Ball',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'loading-ball' )
  }
};

export const StyleLoadingBars: StoryObj = {
  name: 'Style: Loading Bars',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'loading-bars' )
  }
};

export const StyleLoadingInfinity: StoryObj = {
  name: 'Style: Loading Infinity',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'loading-infinity' )
  }
};

export const SizeLoadingXs: StoryObj = {
  name: 'Size: Loading Xs',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'loading-xs' )
  }
};

export const SizeLoadingSm: StoryObj = {
  name: 'Size: Loading Sm',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'loading-sm' )
  }
};

export const SizeLoadingMd: StoryObj = {
  name: 'Size: Loading Md',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'loading-md' )
  }
};

export const SizeLoadingLg: StoryObj = {
  name: 'Size: Loading Lg',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'loading-lg' )
  }
};

export const SizeLoadingXl: StoryObj = {
  name: 'Size: Loading Xl',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'loading-xl' )
  }
};

export const CombinedShowcase: StoryObj = {
  name: 'Combined Showcase',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'loading-spinner loading-xs' )
  }
};
