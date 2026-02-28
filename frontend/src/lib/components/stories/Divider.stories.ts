import type { Meta, StoryObj } from '@storybook/svelte';
import { componentDefaults, createSlotSnippet, namedSlots } from '../../stories/fixtures';
import Divider from '../Divider.svelte';

const componentDefaultsForStory = componentDefaults['Divider'] ?? {};
const namedSlot = namedSlots['Divider'];
const shouldApplySlot = typeof namedSlot === 'string' && namedSlot.trim().length > 0;
const hasChildrenDefault = Object.prototype.hasOwnProperty.call(componentDefaultsForStory, 'children');

const defaults = {
  ...componentDefaultsForStory,
  ...(shouldApplySlot && !hasChildrenDefault ? { children: createSlotSnippet(namedSlot) } : {})
};

const render = (args: Record<string, unknown>) => ({
  Component: Divider,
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
  title: 'DaisyUI/Components/Layout/Divider',
  id: 'components-divider',
  component: Divider,
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof Divider>;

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

export const ColorDividerNeutral: StoryObj = {
  name: 'Color: Divider Neutral',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'divider-neutral' )
  }
};

export const ColorDividerPrimary: StoryObj = {
  name: 'Color: Divider Primary',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'divider-primary' )
  }
};

export const ColorDividerSecondary: StoryObj = {
  name: 'Color: Divider Secondary',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'divider-secondary' )
  }
};

export const ColorDividerAccent: StoryObj = {
  name: 'Color: Divider Accent',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'divider-accent' )
  }
};

export const ColorDividerSuccess: StoryObj = {
  name: 'Color: Divider Success',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'divider-success' )
  }
};

export const ColorDividerWarning: StoryObj = {
  name: 'Color: Divider Warning',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'divider-warning' )
  }
};

export const ColorDividerInfo: StoryObj = {
  name: 'Color: Divider Info',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'divider-info' )
  }
};

export const ColorDividerError: StoryObj = {
  name: 'Color: Divider Error',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'divider-error' )
  }
};

export const DirectionDividerVertical: StoryObj = {
  name: 'Direction: Divider Vertical',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'divider-vertical' )
  }
};

export const DirectionDividerHorizontal: StoryObj = {
  name: 'Direction: Divider Horizontal',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'divider-horizontal' )
  }
};

export const PlacementDividerStart: StoryObj = {
  name: 'Placement: Divider Start',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'divider-start' )
  }
};

export const PlacementDividerEnd: StoryObj = {
  name: 'Placement: Divider End',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'divider-end' )
  }
};

export const CombinedShowcase: StoryObj = {
  name: 'Combined Showcase',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'divider-neutral divider-vertical divider-start' )
  }
};
