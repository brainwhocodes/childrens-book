import type { Meta, StoryObj } from '@storybook/svelte';
import { componentDefaults, createSlotSnippet, namedSlots } from '../../stories/fixtures';
import FileInput from '../FileInput.svelte';

const componentDefaultsForStory = componentDefaults['FileInput'] ?? {};
const namedSlot = namedSlots['FileInput'];
const shouldApplySlot = typeof namedSlot === 'string' && namedSlot.trim().length > 0;
const hasChildrenDefault = Object.prototype.hasOwnProperty.call(componentDefaultsForStory, 'children');

const defaults = {
  ...componentDefaultsForStory,
  ...(shouldApplySlot && !hasChildrenDefault ? { children: createSlotSnippet(namedSlot) } : {})
};

const render = (args: Record<string, unknown>) => ({
  Component: FileInput,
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
  title: 'DaisyUI/Components/Form controls/FileInput',
  id: 'components-fileinput',
  component: FileInput,
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof FileInput>;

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

export const StyleFileInputGhost: StoryObj = {
  name: 'Style: File Input Ghost',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'file-input-ghost' )
  }
};

export const ColorFileInputNeutral: StoryObj = {
  name: 'Color: File Input Neutral',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'file-input-neutral' )
  }
};

export const ColorFileInputPrimary: StoryObj = {
  name: 'Color: File Input Primary',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'file-input-primary' )
  }
};

export const ColorFileInputSecondary: StoryObj = {
  name: 'Color: File Input Secondary',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'file-input-secondary' )
  }
};

export const ColorFileInputAccent: StoryObj = {
  name: 'Color: File Input Accent',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'file-input-accent' )
  }
};

export const ColorFileInputInfo: StoryObj = {
  name: 'Color: File Input Info',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'file-input-info' )
  }
};

export const ColorFileInputSuccess: StoryObj = {
  name: 'Color: File Input Success',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'file-input-success' )
  }
};

export const ColorFileInputWarning: StoryObj = {
  name: 'Color: File Input Warning',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'file-input-warning' )
  }
};

export const ColorFileInputError: StoryObj = {
  name: 'Color: File Input Error',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'file-input-error' )
  }
};

export const SizeFileInputXs: StoryObj = {
  name: 'Size: File Input Xs',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'file-input-xs' )
  }
};

export const SizeFileInputSm: StoryObj = {
  name: 'Size: File Input Sm',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'file-input-sm' )
  }
};

export const SizeFileInputMd: StoryObj = {
  name: 'Size: File Input Md',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'file-input-md' )
  }
};

export const SizeFileInputLg: StoryObj = {
  name: 'Size: File Input Lg',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'file-input-lg' )
  }
};

export const SizeFileInputXl: StoryObj = {
  name: 'Size: File Input Xl',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'file-input-xl' )
  }
};

export const CombinedShowcase: StoryObj = {
  name: 'Combined Showcase',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'file-input-ghost file-input-neutral file-input-xs' )
  }
};
