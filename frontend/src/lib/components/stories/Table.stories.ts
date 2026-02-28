import type { Meta, StoryObj } from '@storybook/svelte';
import StoryRenderer from '../../stories/StoryRenderer.svelte';
import { componentDefaults, namedSlots } from '../../stories/fixtures';
import Table from './Table.svelte';

const defaults = componentDefaults['Table'] ?? {};
const slotContent = namedSlots['Table'] ?? '';

const render = (args: Record<string, unknown>) => ({
  Component: StoryRenderer,
  props: {
    storyComponent: Table,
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
  title: 'DaisyUI/Components/Data display/Table',
  id: 'components-table',
  component: Table,
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof Table>;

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

export const ModifierTableZebra: StoryObj = {
  name: 'Modifier: Table Zebra',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'table-zebra' )
  }
};

export const ModifierTablePinRows: StoryObj = {
  name: 'Modifier: Table Pin Rows',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'table-pin-rows' )
  }
};

export const ModifierTablePinCols: StoryObj = {
  name: 'Modifier: Table Pin Cols',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'table-pin-cols' )
  }
};

export const SizeTableXs: StoryObj = {
  name: 'Size: Table Xs',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'table-xs' )
  }
};

export const SizeTableSm: StoryObj = {
  name: 'Size: Table Sm',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'table-sm' )
  }
};

export const SizeTableMd: StoryObj = {
  name: 'Size: Table Md',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'table-md' )
  }
};

export const SizeTableLg: StoryObj = {
  name: 'Size: Table Lg',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'table-lg' )
  }
};

export const SizeTableXl: StoryObj = {
  name: 'Size: Table Xl',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'table-xl' )
  }
};

export const CombinedShowcase: StoryObj = {
  name: 'Combined Showcase',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'table-zebra table-xs' )
  }
};

