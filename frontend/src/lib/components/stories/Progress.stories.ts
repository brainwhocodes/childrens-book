import type { Meta, StoryObj } from '@storybook/svelte';
import { componentDefaults, createSlotSnippet, namedSlots } from '../../stories/fixtures';
import Progress from '../Progress.svelte';

const componentDefaultsForStory = componentDefaults['Progress'] ?? {};
const namedSlot = namedSlots['Progress'];
const shouldApplySlot = typeof namedSlot === 'string' && namedSlot.trim().length > 0;
const hasChildrenDefault = Object.prototype.hasOwnProperty.call(componentDefaultsForStory, 'children');

const defaults = {
  ...componentDefaultsForStory,
  ...(shouldApplySlot && !hasChildrenDefault ? { children: createSlotSnippet(namedSlot) } : {})
};

const render = (args: Record<string, unknown>) => ({
  Component: Progress,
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
  title: 'DaisyUI/Components/Feedback/Progress',
  id: 'components-progress',
  component: Progress,
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof Progress>;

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

export const ColorProgressNeutral: StoryObj = {
  name: 'Color: Progress Neutral',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'progress-neutral' )
  }
};

export const ColorProgressPrimary: StoryObj = {
  name: 'Color: Progress Primary',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'progress-primary' )
  }
};

export const ColorProgressSecondary: StoryObj = {
  name: 'Color: Progress Secondary',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'progress-secondary' )
  }
};

export const ColorProgressAccent: StoryObj = {
  name: 'Color: Progress Accent',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'progress-accent' )
  }
};

export const ColorProgressInfo: StoryObj = {
  name: 'Color: Progress Info',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'progress-info' )
  }
};

export const ColorProgressSuccess: StoryObj = {
  name: 'Color: Progress Success',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'progress-success' )
  }
};

export const ColorProgressWarning: StoryObj = {
  name: 'Color: Progress Warning',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'progress-warning' )
  }
};

export const ColorProgressError: StoryObj = {
  name: 'Color: Progress Error',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'progress-error' )
  }
};
