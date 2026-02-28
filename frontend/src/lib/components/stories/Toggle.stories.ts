import type { Meta, StoryObj } from '@storybook/svelte';
import StoryRenderer from '../../stories/StoryRenderer.svelte';
import { componentDefaults, namedSlots } from '../../stories/fixtures';
import Toggle from './Toggle.svelte';

const defaults = componentDefaults['Toggle'] ?? {};
const slotContent = namedSlots['Toggle'] ?? '';

const render = (args: Record<string, unknown>) => ({
  Component: StoryRenderer,
  props: {
    storyComponent: Toggle,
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
  title: 'DaisyUI/Components/Form controls/Toggle',
  id: 'components-toggle',
  component: Toggle,
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof Toggle>;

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

export const ColorTogglePrimary: StoryObj = {
  name: 'Color: Toggle Primary',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'toggle-primary' )
  }
};

export const ColorToggleSecondary: StoryObj = {
  name: 'Color: Toggle Secondary',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'toggle-secondary' )
  }
};

export const ColorToggleAccent: StoryObj = {
  name: 'Color: Toggle Accent',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'toggle-accent' )
  }
};

export const ColorToggleNeutral: StoryObj = {
  name: 'Color: Toggle Neutral',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'toggle-neutral' )
  }
};

export const ColorToggleSuccess: StoryObj = {
  name: 'Color: Toggle Success',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'toggle-success' )
  }
};

export const ColorToggleWarning: StoryObj = {
  name: 'Color: Toggle Warning',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'toggle-warning' )
  }
};

export const ColorToggleInfo: StoryObj = {
  name: 'Color: Toggle Info',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'toggle-info' )
  }
};

export const ColorToggleError: StoryObj = {
  name: 'Color: Toggle Error',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'toggle-error' )
  }
};

export const SizeToggleXs: StoryObj = {
  name: 'Size: Toggle Xs',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'toggle-xs' )
  }
};

export const SizeToggleSm: StoryObj = {
  name: 'Size: Toggle Sm',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'toggle-sm' )
  }
};

export const SizeToggleMd: StoryObj = {
  name: 'Size: Toggle Md',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'toggle-md' )
  }
};

export const SizeToggleLg: StoryObj = {
  name: 'Size: Toggle Lg',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'toggle-lg' )
  }
};

export const SizeToggleXl: StoryObj = {
  name: 'Size: Toggle Xl',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'toggle-xl' )
  }
};

export const CombinedShowcase: StoryObj = {
  name: 'Combined Showcase',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'toggle-primary toggle-xs' )
  }
};

