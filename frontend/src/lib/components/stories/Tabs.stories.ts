import type { Meta, StoryObj } from '@storybook/svelte';
import { componentDefaults, createSlotSnippet, namedSlots } from '../../stories/fixtures';
import Tabs from '../Tabs.svelte';

const componentDefaultsForStory = componentDefaults['Tabs'] ?? {};
const namedSlot = namedSlots['Tabs'];
const shouldApplySlot = typeof namedSlot === 'string' && namedSlot.trim().length > 0;
const hasChildrenDefault = Object.prototype.hasOwnProperty.call(componentDefaultsForStory, 'children');

const defaults = {
  ...componentDefaultsForStory,
  ...(shouldApplySlot && !hasChildrenDefault ? { children: createSlotSnippet(namedSlot) } : {})
};

const render = (args: Record<string, unknown>) => ({
  Component: Tabs,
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
  title: 'DaisyUI/Components/Navigation/Tabs',
  id: 'components-tabs',
  component: Tabs,
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof Tabs>;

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

export const StyleTabsBox: StoryObj = {
  name: 'Style: Tabs Box',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'tabs-box' )
  }
};

export const StyleTabsBorder: StoryObj = {
  name: 'Style: Tabs Border',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'tabs-border' )
  }
};

export const StyleTabsLift: StoryObj = {
  name: 'Style: Tabs Lift',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'tabs-lift' )
  }
};

export const ModifierTabActive: StoryObj = {
  name: 'Modifier: Tab Active',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'tab-active' )
  }
};

export const ModifierTabDisabled: StoryObj = {
  name: 'Modifier: Tab Disabled',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'tab-disabled' )
  }
};

export const PlacementTabsTop: StoryObj = {
  name: 'Placement: Tabs Top',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'tabs-top' )
  }
};

export const PlacementTabsBottom: StoryObj = {
  name: 'Placement: Tabs Bottom',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'tabs-bottom' )
  }
};

export const CombinedShowcase: StoryObj = {
  name: 'Combined Showcase',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'tabs-box tab-active tabs-top' )
  }
};
