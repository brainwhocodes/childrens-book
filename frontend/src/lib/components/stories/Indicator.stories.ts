import type { Meta, StoryObj } from '@storybook/svelte';
import StoryRenderer from '../../stories/StoryRenderer.svelte';
import { componentDefaults, namedSlots } from '../../stories/fixtures';
import Indicator from './Indicator.svelte';

const defaults = componentDefaults['Indicator'] ?? {};
const slotContent = namedSlots['Indicator'] ?? '';

const render = (args: Record<string, unknown>) => ({
  Component: StoryRenderer,
  props: {
    storyComponent: Indicator,
    storyProps: args,
    slotContent
  }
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
  title: 'DaisyUI/Components/Utility/Indicator',
  id: 'components-indicator',
  component: Indicator,
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof Indicator>;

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

export const PlacementIndicatorStart: StoryObj = {
  name: 'Placement: Indicator Start',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'indicator-start' )
  }
};

export const PlacementIndicatorCenter: StoryObj = {
  name: 'Placement: Indicator Center',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'indicator-center' )
  }
};

export const PlacementIndicatorEnd: StoryObj = {
  name: 'Placement: Indicator End',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'indicator-end' )
  }
};

export const PlacementIndicatorTop: StoryObj = {
  name: 'Placement: Indicator Top',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'indicator-top' )
  }
};

export const PlacementIndicatorMiddle: StoryObj = {
  name: 'Placement: Indicator Middle',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'indicator-middle' )
  }
};

export const PlacementIndicatorBottom: StoryObj = {
  name: 'Placement: Indicator Bottom',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'indicator-bottom' )
  }
};

