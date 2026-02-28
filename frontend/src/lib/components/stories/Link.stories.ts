import type { Meta, StoryObj } from '@storybook/svelte';
import StoryRenderer from '../../stories/StoryRenderer.svelte';
import { componentDefaults, namedSlots } from '../../stories/fixtures';
import Link from './Link.svelte';

const defaults = componentDefaults['Link'] ?? {};
const slotContent = namedSlots['Link'] ?? '';

const render = (args: Record<string, unknown>) => ({
  Component: StoryRenderer,
  props: {
    storyComponent: Link,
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
  title: 'DaisyUI/Components/Navigation/Link',
  id: 'components-link',
  component: Link,
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof Link>;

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

export const StyleLinkHover: StoryObj = {
  name: 'Style: Link Hover',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'link-hover' )
  }
};

export const ColorLinkNeutral: StoryObj = {
  name: 'Color: Link Neutral',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'link-neutral' )
  }
};

export const ColorLinkPrimary: StoryObj = {
  name: 'Color: Link Primary',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'link-primary' )
  }
};

export const ColorLinkSecondary: StoryObj = {
  name: 'Color: Link Secondary',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'link-secondary' )
  }
};

export const ColorLinkAccent: StoryObj = {
  name: 'Color: Link Accent',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'link-accent' )
  }
};

export const ColorLinkSuccess: StoryObj = {
  name: 'Color: Link Success',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'link-success' )
  }
};

export const ColorLinkInfo: StoryObj = {
  name: 'Color: Link Info',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'link-info' )
  }
};

export const ColorLinkWarning: StoryObj = {
  name: 'Color: Link Warning',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'link-warning' )
  }
};

export const ColorLinkError: StoryObj = {
  name: 'Color: Link Error',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'link-error' )
  }
};

export const CombinedShowcase: StoryObj = {
  name: 'Combined Showcase',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'link-hover link-neutral' )
  }
};

