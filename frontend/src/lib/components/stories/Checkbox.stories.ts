import type { Meta, StoryObj } from '@storybook/svelte';
import { componentDefaults, createSlotSnippet, namedSlots } from '../../stories/fixtures';
import Checkbox from '../Checkbox.svelte';

const componentDefaultsForStory = componentDefaults['Checkbox'] ?? {};
const namedSlot = namedSlots['Checkbox'];
const shouldApplySlot = typeof namedSlot === 'string' && namedSlot.trim().length > 0;
const hasChildrenDefault = Object.prototype.hasOwnProperty.call(componentDefaultsForStory, 'children');

const defaults = {
  ...componentDefaultsForStory,
  ...(shouldApplySlot && !hasChildrenDefault ? { children: createSlotSnippet(namedSlot) } : {})
};

const render = (args: Record<string, unknown>) => ({
  Component: Checkbox,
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
  title: 'DaisyUI/Components/Form controls/Checkbox',
  id: 'components-checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof Checkbox>;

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

export const ColorCheckboxPrimary: StoryObj = {
  name: 'Color: Checkbox Primary',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'checkbox-primary' )
  }
};

export const ColorCheckboxSecondary: StoryObj = {
  name: 'Color: Checkbox Secondary',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'checkbox-secondary' )
  }
};

export const ColorCheckboxAccent: StoryObj = {
  name: 'Color: Checkbox Accent',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'checkbox-accent' )
  }
};

export const ColorCheckboxNeutral: StoryObj = {
  name: 'Color: Checkbox Neutral',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'checkbox-neutral' )
  }
};

export const ColorCheckboxSuccess: StoryObj = {
  name: 'Color: Checkbox Success',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'checkbox-success' )
  }
};

export const ColorCheckboxWarning: StoryObj = {
  name: 'Color: Checkbox Warning',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'checkbox-warning' )
  }
};

export const ColorCheckboxInfo: StoryObj = {
  name: 'Color: Checkbox Info',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'checkbox-info' )
  }
};

export const ColorCheckboxError: StoryObj = {
  name: 'Color: Checkbox Error',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'checkbox-error' )
  }
};

export const SizeCheckboxXs: StoryObj = {
  name: 'Size: Checkbox Xs',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'checkbox-xs' )
  }
};

export const SizeCheckboxSm: StoryObj = {
  name: 'Size: Checkbox Sm',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'checkbox-sm' )
  }
};

export const SizeCheckboxMd: StoryObj = {
  name: 'Size: Checkbox Md',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'checkbox-md' )
  }
};

export const SizeCheckboxLg: StoryObj = {
  name: 'Size: Checkbox Lg',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'checkbox-lg' )
  }
};

export const SizeCheckboxXl: StoryObj = {
  name: 'Size: Checkbox Xl',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'checkbox-xl' )
  }
};

export const CombinedShowcase: StoryObj = {
  name: 'Combined Showcase',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'checkbox-primary checkbox-xs' )
  }
};
