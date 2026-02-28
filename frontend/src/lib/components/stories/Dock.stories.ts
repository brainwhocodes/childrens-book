import type { Meta, StoryObj } from '@storybook/svelte';
import StoryRenderer from '../../stories/StoryRenderer.svelte';
import { componentDefaults, namedSlots } from '../../stories/fixtures';
import Dock from './Dock.svelte';

const defaults = componentDefaults['Dock'] ?? {};
const slotContent = namedSlots['Dock'] ?? '';

const render = (args: Record<string, unknown>) => ({
  Component: StoryRenderer,
  props: {
    storyComponent: Dock,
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
  title: 'DaisyUI/Components/Navigation/Dock',
  id: 'components-dock',
  component: Dock,
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof Dock>;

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

export const ModifierDockActive: StoryObj = {
  name: 'Modifier: Dock Active',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'dock-active' )
  }
};

export const SizeDockXs: StoryObj = {
  name: 'Size: Dock Xs',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'dock-xs' )
  }
};

export const SizeDockSm: StoryObj = {
  name: 'Size: Dock Sm',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'dock-sm' )
  }
};

export const SizeDockMd: StoryObj = {
  name: 'Size: Dock Md',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'dock-md' )
  }
};

export const SizeDockLg: StoryObj = {
  name: 'Size: Dock Lg',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'dock-lg' )
  }
};

export const SizeDockXl: StoryObj = {
  name: 'Size: Dock Xl',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'dock-xl' )
  }
};

export const CombinedShowcase: StoryObj = {
  name: 'Combined Showcase',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'dock-active dock-xs' )
  }
};

