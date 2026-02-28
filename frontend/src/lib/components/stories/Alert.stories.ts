import type { Meta, StoryObj } from '@storybook/svelte';
import { componentDefaults, createSlotSnippet, namedSlots } from '../../stories/fixtures';
import Alert from '../Alert.svelte';

const componentDefaultsForStory = componentDefaults['Alert'] ?? {};
const namedSlot = namedSlots['Alert'];
const shouldApplySlot = typeof namedSlot === 'string' && namedSlot.trim().length > 0;
const hasChildrenDefault = Object.prototype.hasOwnProperty.call(componentDefaultsForStory, 'children');

const defaults = {
  ...componentDefaultsForStory,
  ...(shouldApplySlot && !hasChildrenDefault ? { children: createSlotSnippet(namedSlot) } : {})
};

const render = (args: Record<string, unknown>) => ({
  Component: Alert,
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
  title: 'DaisyUI/Components/Feedback/Alert',
  id: 'components-alert',
  component: Alert,
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof Alert>;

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

export const StyleAlertOutline: StoryObj = {
  name: 'Style: Alert Outline',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'alert-outline' )
  }
};

export const StyleAlertDash: StoryObj = {
  name: 'Style: Alert Dash',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'alert-dash' )
  }
};

export const StyleAlertSoft: StoryObj = {
  name: 'Style: Alert Soft',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'alert-soft' )
  }
};

export const ColorAlertInfo: StoryObj = {
  name: 'Color: Alert Info',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'alert-info' )
  }
};

export const ColorAlertSuccess: StoryObj = {
  name: 'Color: Alert Success',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'alert-success' )
  }
};

export const ColorAlertWarning: StoryObj = {
  name: 'Color: Alert Warning',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'alert-warning' )
  }
};

export const ColorAlertError: StoryObj = {
  name: 'Color: Alert Error',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'alert-error' )
  }
};

export const DirectionAlertVertical: StoryObj = {
  name: 'Direction: Alert Vertical',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'alert-vertical' )
  }
};

export const DirectionAlertHorizontal: StoryObj = {
  name: 'Direction: Alert Horizontal',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'alert-horizontal' )
  }
};

export const CombinedShowcase: StoryObj = {
  name: 'Combined Showcase',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'alert-outline alert-info alert-vertical' )
  }
};
