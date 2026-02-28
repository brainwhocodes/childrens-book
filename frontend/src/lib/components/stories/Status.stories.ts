import type { Meta, StoryObj } from '@storybook/svelte';
import { componentDefaults, createSlotSnippet, namedSlots } from '../../stories/fixtures';
import Status from '../Status.svelte';

const componentDefaultsForStory = componentDefaults['Status'] ?? {};
const namedSlot = namedSlots['Status'];
const shouldApplySlot = typeof namedSlot === 'string' && namedSlot.trim().length > 0;
const hasChildrenDefault = Object.prototype.hasOwnProperty.call(componentDefaultsForStory, 'children');

const defaults = {
  ...componentDefaultsForStory,
  ...(shouldApplySlot && !hasChildrenDefault ? { children: createSlotSnippet(namedSlot) } : {})
};

const render = (args: Record<string, unknown>) => ({
  Component: Status,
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
  title: 'DaisyUI/Components/Feedback/Status',
  id: 'components-status',
  component: Status,
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof Status>;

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

export const ColorStatusNeutral: StoryObj = {
  name: 'Color: Status Neutral',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'status-neutral' )
  }
};

export const ColorStatusPrimary: StoryObj = {
  name: 'Color: Status Primary',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'status-primary' )
  }
};

export const ColorStatusSecondary: StoryObj = {
  name: 'Color: Status Secondary',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'status-secondary' )
  }
};

export const ColorStatusAccent: StoryObj = {
  name: 'Color: Status Accent',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'status-accent' )
  }
};

export const ColorStatusInfo: StoryObj = {
  name: 'Color: Status Info',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'status-info' )
  }
};

export const ColorStatusSuccess: StoryObj = {
  name: 'Color: Status Success',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'status-success' )
  }
};

export const ColorStatusWarning: StoryObj = {
  name: 'Color: Status Warning',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'status-warning' )
  }
};

export const ColorStatusError: StoryObj = {
  name: 'Color: Status Error',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'status-error' )
  }
};

export const SizeStatusXs: StoryObj = {
  name: 'Size: Status Xs',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'status-xs' )
  }
};

export const SizeStatusSm: StoryObj = {
  name: 'Size: Status Sm',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'status-sm' )
  }
};

export const SizeStatusMd: StoryObj = {
  name: 'Size: Status Md',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'status-md' )
  }
};

export const SizeStatusLg: StoryObj = {
  name: 'Size: Status Lg',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'status-lg' )
  }
};

export const SizeStatusXl: StoryObj = {
  name: 'Size: Status Xl',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'status-xl' )
  }
};

export const CombinedShowcase: StoryObj = {
  name: 'Combined Showcase',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'status-neutral status-xs' )
  }
};
