import type { Meta, StoryObj } from '@storybook/svelte';
import { componentDefaults, createSlotSnippet, namedSlots } from '../../stories/fixtures';
import Menu from '../Menu.svelte';

const componentDefaultsForStory = componentDefaults['Menu'] ?? {};
const namedSlot = namedSlots['Menu'];
const shouldApplySlot = typeof namedSlot === 'string' && namedSlot.trim().length > 0;
const hasChildrenDefault = Object.prototype.hasOwnProperty.call(componentDefaultsForStory, 'children');

const defaults = {
  ...componentDefaultsForStory,
  ...(shouldApplySlot && !hasChildrenDefault ? { children: createSlotSnippet(namedSlot) } : {})
};

const render = (args: Record<string, unknown>) => ({
  Component: Menu,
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
  title: 'DaisyUI/Components/Navigation/Menu',
  id: 'components-menu',
  component: Menu,
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof Menu>;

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

export const ModifierMenuDisabled: StoryObj = {
  name: 'Modifier: Menu Disabled',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'menu-disabled' )
  }
};

export const ModifierMenuActive: StoryObj = {
  name: 'Modifier: Menu Active',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'menu-active' )
  }
};

export const ModifierMenuFocus: StoryObj = {
  name: 'Modifier: Menu Focus',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'menu-focus' )
  }
};

export const ModifierMenuDropdownShow: StoryObj = {
  name: 'Modifier: Menu Dropdown Show',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'menu-dropdown-show' )
  }
};

export const SizeMenuXs: StoryObj = {
  name: 'Size: Menu Xs',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'menu-xs' )
  }
};

export const SizeMenuSm: StoryObj = {
  name: 'Size: Menu Sm',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'menu-sm' )
  }
};

export const SizeMenuMd: StoryObj = {
  name: 'Size: Menu Md',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'menu-md' )
  }
};

export const SizeMenuLg: StoryObj = {
  name: 'Size: Menu Lg',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'menu-lg' )
  }
};

export const SizeMenuXl: StoryObj = {
  name: 'Size: Menu Xl',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'menu-xl' )
  }
};

export const DirectionMenuVertical: StoryObj = {
  name: 'Direction: Menu Vertical',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'menu-vertical' )
  }
};

export const DirectionMenuHorizontal: StoryObj = {
  name: 'Direction: Menu Horizontal',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'menu-horizontal' )
  }
};

export const CombinedShowcase: StoryObj = {
  name: 'Combined Showcase',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'menu-disabled menu-xs menu-vertical' )
  }
};
