import type { Meta, StoryObj } from '@storybook/svelte';
import { componentDefaults, createSlotSnippet, namedSlots } from '../../stories/fixtures';
import Carousel from '../Carousel.svelte';

const componentDefaultsForStory = componentDefaults['Carousel'] ?? {};
const namedSlot = namedSlots['Carousel'];
const shouldApplySlot = typeof namedSlot === 'string' && namedSlot.trim().length > 0;
const hasChildrenDefault = Object.prototype.hasOwnProperty.call(componentDefaultsForStory, 'children');

const defaults = {
  ...componentDefaultsForStory,
  ...(shouldApplySlot && !hasChildrenDefault ? { children: createSlotSnippet(namedSlot) } : {})
};

const render = (args: Record<string, unknown>) => ({
  Component: Carousel,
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
  title: 'DaisyUI/Components/Data containers/Carousel',
  id: 'components-carousel',
  component: Carousel,
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof Carousel>;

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

export const ModifierCarouselStart: StoryObj = {
  name: 'Modifier: Carousel Start',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'carousel-start' )
  }
};

export const ModifierCarouselCenter: StoryObj = {
  name: 'Modifier: Carousel Center',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'carousel-center' )
  }
};

export const ModifierCarouselEnd: StoryObj = {
  name: 'Modifier: Carousel End',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'carousel-end' )
  }
};

export const DirectionCarouselHorizontal: StoryObj = {
  name: 'Direction: Carousel Horizontal',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'carousel-horizontal' )
  }
};

export const DirectionCarouselVertical: StoryObj = {
  name: 'Direction: Carousel Vertical',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'carousel-vertical' )
  }
};

export const CombinedShowcase: StoryObj = {
  name: 'Combined Showcase',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'carousel-start carousel-horizontal' )
  }
};
