import type { Meta, StoryObj } from '@storybook/svelte';
import StoryRenderer from '../../stories/StoryRenderer.svelte';
import { componentDefaults, namedSlots } from '../../stories/fixtures';
import Collapse from './Collapse.svelte';

const defaults = componentDefaults['Collapse'] ?? {};
const slotContent = namedSlots['Collapse'] ?? '';

const render = (args: Record<string, unknown>) => ({
  Component: StoryRenderer,
  props: {
    storyComponent: Collapse,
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
  title: 'DaisyUI/Components/Layout/Collapse',
  id: 'components-collapse',
  component: Collapse,
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof Collapse>;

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

export const ModifierCollapseArrow: StoryObj = {
  name: 'Modifier: Collapse Arrow',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'collapse-arrow' )
  }
};

export const ModifierCollapsePlus: StoryObj = {
  name: 'Modifier: Collapse Plus',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'collapse-plus' )
  }
};

export const ModifierCollapseOpen: StoryObj = {
  name: 'Modifier: Collapse Open',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'collapse-open' )
  }
};

export const ModifierCollapseClose: StoryObj = {
  name: 'Modifier: Collapse Close',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'collapse-close' )
  }
};

