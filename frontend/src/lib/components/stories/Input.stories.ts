import type { Meta, StoryObj } from '@storybook/svelte';
import { componentDefaults, createSlotSnippet, namedSlots } from '../../stories/fixtures';
import Input from '../Input.svelte';

const componentDefaultsForStory = componentDefaults['Input'] ?? {};
const namedSlot = namedSlots['Input'];
const shouldApplySlot = typeof namedSlot === 'string' && namedSlot.trim().length > 0;
const hasChildrenDefault = Object.prototype.hasOwnProperty.call(componentDefaultsForStory, 'children');

const defaults = {
  ...componentDefaultsForStory,
  ...(shouldApplySlot && !hasChildrenDefault ? { children: createSlotSnippet(namedSlot) } : {})
};

const render = (args: Record<string, unknown>) => ({
  Component: Input,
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
  title: 'DaisyUI/Components/Form controls/Input',
  id: 'components-input',
  component: Input,
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof Input>;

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

export const StyleInputGhost: StoryObj = {
  name: 'Style: Input Ghost',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'input-ghost' )
  }
};

export const ColorInputNeutral: StoryObj = {
  name: 'Color: Input Neutral',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'input-neutral' )
  }
};

export const ColorInputPrimary: StoryObj = {
  name: 'Color: Input Primary',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'input-primary' )
  }
};

export const ColorInputSecondary: StoryObj = {
  name: 'Color: Input Secondary',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'input-secondary' )
  }
};

export const ColorInputAccent: StoryObj = {
  name: 'Color: Input Accent',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'input-accent' )
  }
};

export const ColorInputInfo: StoryObj = {
  name: 'Color: Input Info',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'input-info' )
  }
};

export const ColorInputSuccess: StoryObj = {
  name: 'Color: Input Success',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'input-success' )
  }
};

export const ColorInputWarning: StoryObj = {
  name: 'Color: Input Warning',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'input-warning' )
  }
};

export const ColorInputError: StoryObj = {
  name: 'Color: Input Error',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'input-error' )
  }
};

export const SizeInputXs: StoryObj = {
  name: 'Size: Input Xs',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'input-xs' )
  }
};

export const SizeInputSm: StoryObj = {
  name: 'Size: Input Sm',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'input-sm' )
  }
};

export const SizeInputMd: StoryObj = {
  name: 'Size: Input Md',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'input-md' )
  }
};

export const SizeInputLg: StoryObj = {
  name: 'Size: Input Lg',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'input-lg' )
  }
};

export const SizeInputXl: StoryObj = {
  name: 'Size: Input Xl',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'input-xl' )
  }
};

export const CombinedShowcase: StoryObj = {
  name: 'Combined Showcase',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'input-ghost input-neutral input-xs' )
  }
};
