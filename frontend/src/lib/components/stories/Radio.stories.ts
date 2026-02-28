import type { Meta, StoryObj } from '@storybook/svelte';
import { componentDefaults, createSlotSnippet, namedSlots } from '../../stories/fixtures';
import Radio from '../Radio.svelte';

const componentDefaultsForStory = componentDefaults['Radio'] ?? {};
const namedSlot = namedSlots['Radio'];
const shouldApplySlot = typeof namedSlot === 'string' && namedSlot.trim().length > 0;
const hasChildrenDefault = Object.prototype.hasOwnProperty.call(componentDefaultsForStory, 'children');

const defaults = {
  ...componentDefaultsForStory,
  ...(shouldApplySlot && !hasChildrenDefault ? { children: createSlotSnippet(namedSlot) } : {})
};

const render = (args: Record<string, unknown>) => ({
  Component: Radio,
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
  title: 'DaisyUI/Components/Form controls/Radio',
  id: 'components-radio',
  component: Radio,
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof Radio>;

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

export const ColorRadioNeutral: StoryObj = {
  name: 'Color: Radio Neutral',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'radio-neutral' )
  }
};

export const ColorRadioPrimary: StoryObj = {
  name: 'Color: Radio Primary',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'radio-primary' )
  }
};

export const ColorRadioSecondary: StoryObj = {
  name: 'Color: Radio Secondary',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'radio-secondary' )
  }
};

export const ColorRadioAccent: StoryObj = {
  name: 'Color: Radio Accent',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'radio-accent' )
  }
};

export const ColorRadioSuccess: StoryObj = {
  name: 'Color: Radio Success',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'radio-success' )
  }
};

export const ColorRadioWarning: StoryObj = {
  name: 'Color: Radio Warning',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'radio-warning' )
  }
};

export const ColorRadioInfo: StoryObj = {
  name: 'Color: Radio Info',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'radio-info' )
  }
};

export const ColorRadioError: StoryObj = {
  name: 'Color: Radio Error',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'radio-error' )
  }
};

export const SizeRadioXs: StoryObj = {
  name: 'Size: Radio Xs',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'radio-xs' )
  }
};

export const SizeRadioSm: StoryObj = {
  name: 'Size: Radio Sm',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'radio-sm' )
  }
};

export const SizeRadioMd: StoryObj = {
  name: 'Size: Radio Md',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'radio-md' )
  }
};

export const SizeRadioLg: StoryObj = {
  name: 'Size: Radio Lg',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'radio-lg' )
  }
};

export const SizeRadioXl: StoryObj = {
  name: 'Size: Radio Xl',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'radio-xl' )
  }
};

export const CombinedShowcase: StoryObj = {
  name: 'Combined Showcase',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'radio-neutral radio-xs' )
  }
};
