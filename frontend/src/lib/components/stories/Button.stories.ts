import type { Meta, StoryObj } from '@storybook/svelte';
import { componentDefaults, createSlotSnippet, namedSlots } from '../../stories/fixtures';
import Button from '../Button.svelte';

const componentDefaultsForStory = componentDefaults['Button'] ?? {};
const namedSlot = namedSlots['Button'];
const shouldApplySlot = typeof namedSlot === 'string' && namedSlot.trim().length > 0;
const hasChildrenDefault = Object.prototype.hasOwnProperty.call(componentDefaultsForStory, 'children');

const defaults = {
  ...componentDefaultsForStory,
  ...(shouldApplySlot && !hasChildrenDefault ? { children: createSlotSnippet(namedSlot) } : {})
};

const render = (args: Record<string, unknown>) => ({
  Component: Button,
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
  title: 'DaisyUI/Components/Actions/Button',
  id: 'components-button',
  component: Button,
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof Button>;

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

export const ColorBtnNeutral: StoryObj = {
  name: 'Color: Btn Neutral',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'btn-neutral' )
  }
};

export const ColorBtnPrimary: StoryObj = {
  name: 'Color: Btn Primary',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'btn-primary' )
  }
};

export const ColorBtnSecondary: StoryObj = {
  name: 'Color: Btn Secondary',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'btn-secondary' )
  }
};

export const ColorBtnAccent: StoryObj = {
  name: 'Color: Btn Accent',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'btn-accent' )
  }
};

export const ColorBtnInfo: StoryObj = {
  name: 'Color: Btn Info',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'btn-info' )
  }
};

export const ColorBtnSuccess: StoryObj = {
  name: 'Color: Btn Success',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'btn-success' )
  }
};

export const ColorBtnWarning: StoryObj = {
  name: 'Color: Btn Warning',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'btn-warning' )
  }
};

export const ColorBtnError: StoryObj = {
  name: 'Color: Btn Error',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'btn-error' )
  }
};

export const StyleBtnOutline: StoryObj = {
  name: 'Style: Btn Outline',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'btn-outline' )
  }
};

export const StyleBtnDash: StoryObj = {
  name: 'Style: Btn Dash',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'btn-dash' )
  }
};

export const StyleBtnSoft: StoryObj = {
  name: 'Style: Btn Soft',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'btn-soft' )
  }
};

export const StyleBtnGhost: StoryObj = {
  name: 'Style: Btn Ghost',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'btn-ghost' )
  }
};

export const StyleBtnLink: StoryObj = {
  name: 'Style: Btn Link',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'btn-link' )
  }
};

export const BehaviorBtnActive: StoryObj = {
  name: 'Behavior: Btn Active',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'btn-active' )
  }
};

export const BehaviorBtnDisabled: StoryObj = {
  name: 'Behavior: Btn Disabled',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'btn-disabled' )
  }
};

export const SizeBtnXs: StoryObj = {
  name: 'Size: Btn Xs',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'btn-xs' )
  }
};

export const SizeBtnSm: StoryObj = {
  name: 'Size: Btn Sm',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'btn-sm' )
  }
};

export const SizeBtnMd: StoryObj = {
  name: 'Size: Btn Md',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'btn-md' )
  }
};

export const SizeBtnLg: StoryObj = {
  name: 'Size: Btn Lg',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'btn-lg' )
  }
};

export const SizeBtnXl: StoryObj = {
  name: 'Size: Btn Xl',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'btn-xl' )
  }
};

export const ModifierBtnWide: StoryObj = {
  name: 'Modifier: Btn Wide',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'btn-wide' )
  }
};

export const ModifierBtnBlock: StoryObj = {
  name: 'Modifier: Btn Block',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'btn-block' )
  }
};

export const ModifierBtnSquare: StoryObj = {
  name: 'Modifier: Btn Square',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'btn-square' )
  }
};

export const ModifierBtnCircle: StoryObj = {
  name: 'Modifier: Btn Circle',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'btn-circle' )
  }
};

export const CombinedShowcase: StoryObj = {
  name: 'Combined Showcase',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'btn-neutral btn-outline btn-active btn-xs btn-wide' )
  }
};
