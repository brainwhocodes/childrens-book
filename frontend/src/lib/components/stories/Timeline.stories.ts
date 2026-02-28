import type { Meta, StoryObj } from '@storybook/svelte';
import { componentDefaults, createSlotSnippet, namedSlots } from '../../stories/fixtures';
import Timeline from '../Timeline.svelte';

const componentDefaultsForStory = componentDefaults['Timeline'] ?? {};
const namedSlot = namedSlots['Timeline'];
const shouldApplySlot = typeof namedSlot === 'string' && namedSlot.trim().length > 0;
const hasChildrenDefault = Object.prototype.hasOwnProperty.call(componentDefaultsForStory, 'children');

const defaults = {
  ...componentDefaultsForStory,
  ...(shouldApplySlot && !hasChildrenDefault ? { children: createSlotSnippet(namedSlot) } : {})
};

const render = (args: Record<string, unknown>) => ({
  Component: Timeline,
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
  title: 'DaisyUI/Components/Data display/Timeline',
  id: 'components-timeline',
  component: Timeline,
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof Timeline>;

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

export const ModifierTimelineSnapIcon: StoryObj = {
  name: 'Modifier: Timeline Snap Icon',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'timeline-snap-icon' )
  }
};

export const ModifierTimelineBox: StoryObj = {
  name: 'Modifier: Timeline Box',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'timeline-box' )
  }
};

export const ModifierTimelineCompact: StoryObj = {
  name: 'Modifier: Timeline Compact',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'timeline-compact' )
  }
};

export const DirectionTimelineVertical: StoryObj = {
  name: 'Direction: Timeline Vertical',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'timeline-vertical' )
  }
};

export const DirectionTimelineHorizontal: StoryObj = {
  name: 'Direction: Timeline Horizontal',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'timeline-horizontal' )
  }
};

export const CombinedShowcase: StoryObj = {
  name: 'Combined Showcase',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'timeline-snap-icon timeline-vertical' )
  }
};
