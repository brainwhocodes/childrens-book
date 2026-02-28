import type { Meta, StoryObj } from '@storybook/svelte';
import { componentDefaults, createSlotSnippet, namedSlots } from '../../stories/fixtures';
import Textarea from '../Textarea.svelte';

const componentDefaultsForStory = componentDefaults['Textarea'] ?? {};
const namedSlot = namedSlots['Textarea'];
const shouldApplySlot = typeof namedSlot === 'string' && namedSlot.trim().length > 0;
const hasChildrenDefault = Object.prototype.hasOwnProperty.call(componentDefaultsForStory, 'children');

const defaults = {
  ...componentDefaultsForStory,
  ...(shouldApplySlot && !hasChildrenDefault ? { children: createSlotSnippet(namedSlot) } : {})
};

const render = (args: Record<string, unknown>) => ({
  Component: Textarea,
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
  title: 'DaisyUI/Components/Form controls/Textarea',
  id: 'components-textarea',
  component: Textarea,
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof Textarea>;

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

export const StyleTextareaGhost: StoryObj = {
  name: 'Style: Textarea Ghost',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'textarea-ghost' )
  }
};

export const ColorTextareaNeutral: StoryObj = {
  name: 'Color: Textarea Neutral',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'textarea-neutral' )
  }
};

export const ColorTextareaPrimary: StoryObj = {
  name: 'Color: Textarea Primary',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'textarea-primary' )
  }
};

export const ColorTextareaSecondary: StoryObj = {
  name: 'Color: Textarea Secondary',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'textarea-secondary' )
  }
};

export const ColorTextareaAccent: StoryObj = {
  name: 'Color: Textarea Accent',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'textarea-accent' )
  }
};

export const ColorTextareaInfo: StoryObj = {
  name: 'Color: Textarea Info',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'textarea-info' )
  }
};

export const ColorTextareaSuccess: StoryObj = {
  name: 'Color: Textarea Success',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'textarea-success' )
  }
};

export const ColorTextareaWarning: StoryObj = {
  name: 'Color: Textarea Warning',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'textarea-warning' )
  }
};

export const ColorTextareaError: StoryObj = {
  name: 'Color: Textarea Error',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'textarea-error' )
  }
};

export const SizeTextareaXs: StoryObj = {
  name: 'Size: Textarea Xs',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'textarea-xs' )
  }
};

export const SizeTextareaSm: StoryObj = {
  name: 'Size: Textarea Sm',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'textarea-sm' )
  }
};

export const SizeTextareaMd: StoryObj = {
  name: 'Size: Textarea Md',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'textarea-md' )
  }
};

export const SizeTextareaLg: StoryObj = {
  name: 'Size: Textarea Lg',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'textarea-lg' )
  }
};

export const SizeTextareaXl: StoryObj = {
  name: 'Size: Textarea Xl',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'textarea-xl' )
  }
};

export const CombinedShowcase: StoryObj = {
  name: 'Combined Showcase',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'textarea-ghost textarea-neutral textarea-xs' )
  }
};
