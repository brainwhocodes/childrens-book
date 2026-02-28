import type { Meta, StoryObj } from '@storybook/svelte';
import { componentDefaults, createSlotSnippet, namedSlots } from '../../stories/fixtures';
import Card from '../Card.svelte';

const componentDefaultsForStory = componentDefaults['Card'] ?? {};
const namedSlot = namedSlots['Card'];
const shouldApplySlot = typeof namedSlot === 'string' && namedSlot.trim().length > 0;
const hasChildrenDefault = Object.prototype.hasOwnProperty.call(componentDefaultsForStory, 'children');

const defaults = {
  ...componentDefaultsForStory,
  ...(shouldApplySlot && !hasChildrenDefault ? { children: createSlotSnippet(namedSlot) } : {})
};

const render = (args: Record<string, unknown>) => ({
  Component: Card,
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
  title: 'DaisyUI/Components/Data containers/Card',
  id: 'components-card',
  component: Card,
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof Card>;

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

export const StyleCardBorder: StoryObj = {
  name: 'Style: Card Border',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'card-border' )
  }
};

export const StyleCardDash: StoryObj = {
  name: 'Style: Card Dash',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'card-dash' )
  }
};

export const ModifierCardSide: StoryObj = {
  name: 'Modifier: Card Side',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'card-side' )
  }
};

export const ModifierImageFull: StoryObj = {
  name: 'Modifier: Image Full',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'image-full' )
  }
};

export const SizeCardXs: StoryObj = {
  name: 'Size: Card Xs',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'card-xs' )
  }
};

export const SizeCardSm: StoryObj = {
  name: 'Size: Card Sm',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'card-sm' )
  }
};

export const SizeCardMd: StoryObj = {
  name: 'Size: Card Md',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'card-md' )
  }
};

export const SizeCardLg: StoryObj = {
  name: 'Size: Card Lg',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'card-lg' )
  }
};

export const SizeCardXl: StoryObj = {
  name: 'Size: Card Xl',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'card-xl' )
  }
};

export const CombinedShowcase: StoryObj = {
  name: 'Combined Showcase',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'card-border card-side card-xs' )
  }
};
