import type { Meta, StoryObj } from '@storybook/svelte';
import { componentDefaults, createSlotSnippet, namedSlots } from '../../stories/fixtures';
import Select from '../Select.svelte';

const componentDefaultsForStory = componentDefaults['Select'] ?? {};
const namedSlot = namedSlots['Select'];
const shouldApplySlot = typeof namedSlot === 'string' && namedSlot.trim().length > 0;
const hasChildrenDefault = Object.prototype.hasOwnProperty.call(componentDefaultsForStory, 'children');

const defaults = {
  ...componentDefaultsForStory,
  ...(shouldApplySlot && !hasChildrenDefault ? { children: createSlotSnippet(namedSlot) } : {})
};

const render = (args: Record<string, unknown>) => ({
  Component: Select,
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
  title: 'DaisyUI/Components/Form controls/Select',
  id: 'components-select',
  component: Select,
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof Select>;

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

export const StyleSelectGhost: StoryObj = {
  name: 'Style: Select Ghost',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'select-ghost' )
  }
};

export const ColorSelectNeutral: StoryObj = {
  name: 'Color: Select Neutral',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'select-neutral' )
  }
};

export const ColorSelectPrimary: StoryObj = {
  name: 'Color: Select Primary',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'select-primary' )
  }
};

export const ColorSelectSecondary: StoryObj = {
  name: 'Color: Select Secondary',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'select-secondary' )
  }
};

export const ColorSelectAccent: StoryObj = {
  name: 'Color: Select Accent',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'select-accent' )
  }
};

export const ColorSelectInfo: StoryObj = {
  name: 'Color: Select Info',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'select-info' )
  }
};

export const ColorSelectSuccess: StoryObj = {
  name: 'Color: Select Success',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'select-success' )
  }
};

export const ColorSelectWarning: StoryObj = {
  name: 'Color: Select Warning',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'select-warning' )
  }
};

export const ColorSelectError: StoryObj = {
  name: 'Color: Select Error',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'select-error' )
  }
};

export const SizeSelectXs: StoryObj = {
  name: 'Size: Select Xs',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'select-xs' )
  }
};

export const SizeSelectSm: StoryObj = {
  name: 'Size: Select Sm',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'select-sm' )
  }
};

export const SizeSelectMd: StoryObj = {
  name: 'Size: Select Md',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'select-md' )
  }
};

export const SizeSelectLg: StoryObj = {
  name: 'Size: Select Lg',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'select-lg' )
  }
};

export const SizeSelectXl: StoryObj = {
  name: 'Size: Select Xl',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'select-xl' )
  }
};

export const CombinedShowcase: StoryObj = {
  name: 'Combined Showcase',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'select-ghost select-neutral select-xs' )
  }
};
