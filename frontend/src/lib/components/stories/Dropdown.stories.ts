import type { Meta, StoryObj } from '@storybook/svelte';
import { componentDefaults, createSlotSnippet, namedSlots } from '../../stories/fixtures';
import Dropdown from '../Dropdown.svelte';

const componentDefaultsForStory = componentDefaults['Dropdown'] ?? {};
const namedSlot = namedSlots['Dropdown'];
const shouldApplySlot = typeof namedSlot === 'string' && namedSlot.trim().length > 0;
const hasChildrenDefault = Object.prototype.hasOwnProperty.call(componentDefaultsForStory, 'children');

const defaults = {
  ...componentDefaultsForStory,
  ...(shouldApplySlot && !hasChildrenDefault ? { children: createSlotSnippet(namedSlot) } : {})
};

const render = (args: Record<string, unknown>) => ({
  Component: Dropdown,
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
  title: 'DaisyUI/Components/Navigation/Dropdown',
  id: 'components-dropdown',
  component: Dropdown,
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof Dropdown>;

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

export const PlacementDropdownStart: StoryObj = {
  name: 'Placement: Dropdown Start',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'dropdown-start' )
  }
};

export const PlacementDropdownCenter: StoryObj = {
  name: 'Placement: Dropdown Center',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'dropdown-center' )
  }
};

export const PlacementDropdownEnd: StoryObj = {
  name: 'Placement: Dropdown End',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'dropdown-end' )
  }
};

export const PlacementDropdownTop: StoryObj = {
  name: 'Placement: Dropdown Top',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'dropdown-top' )
  }
};

export const PlacementDropdownBottom: StoryObj = {
  name: 'Placement: Dropdown Bottom',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'dropdown-bottom' )
  }
};

export const PlacementDropdownLeft: StoryObj = {
  name: 'Placement: Dropdown Left',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'dropdown-left' )
  }
};

export const PlacementDropdownRight: StoryObj = {
  name: 'Placement: Dropdown Right',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'dropdown-right' )
  }
};

export const ModifierDropdownHover: StoryObj = {
  name: 'Modifier: Dropdown Hover',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'dropdown-hover' )
  }
};

export const ModifierDropdownOpen: StoryObj = {
  name: 'Modifier: Dropdown Open',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'dropdown-open' )
  }
};

export const ModifierDropdownClose: StoryObj = {
  name: 'Modifier: Dropdown Close',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'dropdown-close' )
  }
};

export const CombinedShowcase: StoryObj = {
  name: 'Combined Showcase',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'dropdown-start dropdown-hover' )
  }
};
