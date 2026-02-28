import type { Meta, StoryObj } from '@storybook/svelte';
import { componentDefaults, createSlotSnippet, namedSlots } from '../../stories/fixtures';
import Rating from '../Rating.svelte';

const componentDefaultsForStory = componentDefaults['Rating'] ?? {};
const namedSlot = namedSlots['Rating'];
const shouldApplySlot = typeof namedSlot === 'string' && namedSlot.trim().length > 0;
const hasChildrenDefault = Object.prototype.hasOwnProperty.call(componentDefaultsForStory, 'children');

const defaults = {
  ...componentDefaultsForStory,
  ...(shouldApplySlot && !hasChildrenDefault ? { children: createSlotSnippet(namedSlot) } : {})
};

const render = (args: Record<string, unknown>) => ({
  Component: Rating,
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
  title: 'DaisyUI/Components/Form controls/Rating',
  id: 'components-rating',
  component: Rating,
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof Rating>;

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

export const ModifierRatingHalf: StoryObj = {
  name: 'Modifier: Rating Half',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'rating-half' )
  }
};

export const ModifierRatingHidden: StoryObj = {
  name: 'Modifier: Rating Hidden',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'rating-hidden' )
  }
};

export const SizeRatingXs: StoryObj = {
  name: 'Size: Rating Xs',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'rating-xs' )
  }
};

export const SizeRatingSm: StoryObj = {
  name: 'Size: Rating Sm',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'rating-sm' )
  }
};

export const SizeRatingMd: StoryObj = {
  name: 'Size: Rating Md',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'rating-md' )
  }
};

export const SizeRatingLg: StoryObj = {
  name: 'Size: Rating Lg',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'rating-lg' )
  }
};

export const SizeRatingXl: StoryObj = {
  name: 'Size: Rating Xl',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'rating-xl' )
  }
};

export const CombinedShowcase: StoryObj = {
  name: 'Combined Showcase',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'rating-half rating-xs' )
  }
};
