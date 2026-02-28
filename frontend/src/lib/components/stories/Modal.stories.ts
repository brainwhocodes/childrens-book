import type { Meta, StoryObj } from '@storybook/svelte';
import { componentDefaults, createSlotSnippet, namedSlots } from '../../stories/fixtures';
import Modal from '../Modal.svelte';

const componentDefaultsForStory = componentDefaults['Modal'] ?? {};
const namedSlot = namedSlots['Modal'];
const shouldApplySlot = typeof namedSlot === 'string' && namedSlot.trim().length > 0;
const hasChildrenDefault = Object.prototype.hasOwnProperty.call(componentDefaultsForStory, 'children');

const defaults = {
  ...componentDefaultsForStory,
  ...(shouldApplySlot && !hasChildrenDefault ? { children: createSlotSnippet(namedSlot) } : {})
};

const render = (args: Record<string, unknown>) => ({
  Component: Modal,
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
  title: 'DaisyUI/Components/Overlays/Modal',
  id: 'components-modal',
  component: Modal,
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof Modal>;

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

export const ModifierModalOpen: StoryObj = {
  name: 'Modifier: Modal Open',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'modal-open' )
  }
};

export const PlacementModalTop: StoryObj = {
  name: 'Placement: Modal Top',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'modal-top' )
  }
};

export const PlacementModalMiddle: StoryObj = {
  name: 'Placement: Modal Middle',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'modal-middle' )
  }
};

export const PlacementModalBottom: StoryObj = {
  name: 'Placement: Modal Bottom',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'modal-bottom' )
  }
};

export const PlacementModalStart: StoryObj = {
  name: 'Placement: Modal Start',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'modal-start' )
  }
};

export const PlacementModalEnd: StoryObj = {
  name: 'Placement: Modal End',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'modal-end' )
  }
};

export const CombinedShowcase: StoryObj = {
  name: 'Combined Showcase',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'modal-open modal-top' )
  }
};
