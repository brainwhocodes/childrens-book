import type { Meta, StoryObj } from '@storybook/svelte';
import { componentDefaults, createSlotSnippet, namedSlots } from '../../stories/fixtures';
import Steps from '../Steps.svelte';

const componentDefaultsForStory = componentDefaults['Steps'] ?? {};
const namedSlot = namedSlots['Steps'];
const shouldApplySlot = typeof namedSlot === 'string' && namedSlot.trim().length > 0;
const hasChildrenDefault = Object.prototype.hasOwnProperty.call(componentDefaultsForStory, 'children');

const defaults = {
  ...componentDefaultsForStory,
  ...(shouldApplySlot && !hasChildrenDefault ? { children: createSlotSnippet(namedSlot) } : {})
};

const render = (args: Record<string, unknown>) => ({
  Component: Steps,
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
  title: 'DaisyUI/Components/Data display/Steps',
  id: 'components-steps',
  component: Steps,
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof Steps>;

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

export const ColorStepNeutral: StoryObj = {
  name: 'Color: Step Neutral',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'step-neutral' )
  }
};

export const ColorStepPrimary: StoryObj = {
  name: 'Color: Step Primary',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'step-primary' )
  }
};

export const ColorStepSecondary: StoryObj = {
  name: 'Color: Step Secondary',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'step-secondary' )
  }
};

export const ColorStepAccent: StoryObj = {
  name: 'Color: Step Accent',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'step-accent' )
  }
};

export const ColorStepInfo: StoryObj = {
  name: 'Color: Step Info',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'step-info' )
  }
};

export const ColorStepSuccess: StoryObj = {
  name: 'Color: Step Success',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'step-success' )
  }
};

export const ColorStepWarning: StoryObj = {
  name: 'Color: Step Warning',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'step-warning' )
  }
};

export const ColorStepError: StoryObj = {
  name: 'Color: Step Error',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'step-error' )
  }
};

export const DirectionStepsVertical: StoryObj = {
  name: 'Direction: Steps Vertical',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'steps-vertical' )
  }
};

export const DirectionStepsHorizontal: StoryObj = {
  name: 'Direction: Steps Horizontal',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'steps-horizontal' )
  }
};

export const CombinedShowcase: StoryObj = {
  name: 'Combined Showcase',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'step-neutral steps-vertical' )
  }
};
