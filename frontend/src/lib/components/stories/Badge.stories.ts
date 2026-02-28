import type { Meta, StoryObj } from '@storybook/svelte';
import { componentDefaults, createSlotSnippet, namedSlots } from '../../stories/fixtures';
import Badge from '../Badge.svelte';

const componentDefaultsForStory = componentDefaults['Badge'] ?? {};
const namedSlot = namedSlots['Badge'];
const shouldApplySlot = typeof namedSlot === 'string' && namedSlot.trim().length > 0;
const hasChildrenDefault = Object.prototype.hasOwnProperty.call(componentDefaultsForStory, 'children');

const defaults = {
  ...componentDefaultsForStory,
  ...(shouldApplySlot && !hasChildrenDefault ? { children: createSlotSnippet(namedSlot) } : {})
};

const render = (args: Record<string, unknown>) => ({
  Component: Badge,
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
  title: 'DaisyUI/Components/Data display/Badge',
  id: 'components-badge',
  component: Badge,
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof Badge>;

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

export const StyleBadgeOutline: StoryObj = {
  name: 'Style: Badge Outline',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'badge-outline' )
  }
};

export const StyleBadgeDash: StoryObj = {
  name: 'Style: Badge Dash',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'badge-dash' )
  }
};

export const StyleBadgeSoft: StoryObj = {
  name: 'Style: Badge Soft',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'badge-soft' )
  }
};

export const StyleBadgeGhost: StoryObj = {
  name: 'Style: Badge Ghost',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'badge-ghost' )
  }
};

export const ColorBadgeNeutral: StoryObj = {
  name: 'Color: Badge Neutral',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'badge-neutral' )
  }
};

export const ColorBadgePrimary: StoryObj = {
  name: 'Color: Badge Primary',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'badge-primary' )
  }
};

export const ColorBadgeSecondary: StoryObj = {
  name: 'Color: Badge Secondary',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'badge-secondary' )
  }
};

export const ColorBadgeAccent: StoryObj = {
  name: 'Color: Badge Accent',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'badge-accent' )
  }
};

export const ColorBadgeInfo: StoryObj = {
  name: 'Color: Badge Info',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'badge-info' )
  }
};

export const ColorBadgeSuccess: StoryObj = {
  name: 'Color: Badge Success',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'badge-success' )
  }
};

export const ColorBadgeWarning: StoryObj = {
  name: 'Color: Badge Warning',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'badge-warning' )
  }
};

export const ColorBadgeError: StoryObj = {
  name: 'Color: Badge Error',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'badge-error' )
  }
};

export const SizeBadgeXs: StoryObj = {
  name: 'Size: Badge Xs',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'badge-xs' )
  }
};

export const SizeBadgeSm: StoryObj = {
  name: 'Size: Badge Sm',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'badge-sm' )
  }
};

export const SizeBadgeMd: StoryObj = {
  name: 'Size: Badge Md',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'badge-md' )
  }
};

export const SizeBadgeLg: StoryObj = {
  name: 'Size: Badge Lg',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'badge-lg' )
  }
};

export const SizeBadgeXl: StoryObj = {
  name: 'Size: Badge Xl',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'badge-xl' )
  }
};

export const CombinedShowcase: StoryObj = {
  name: 'Combined Showcase',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'badge-outline badge-neutral badge-xs' )
  }
};
