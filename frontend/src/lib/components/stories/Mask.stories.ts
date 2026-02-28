import type { Meta, StoryObj } from '@storybook/svelte';
import { componentDefaults, createSlotSnippet, namedSlots } from '../../stories/fixtures';
import Mask from '../Mask.svelte';

const componentDefaultsForStory = componentDefaults['Mask'] ?? {};
const namedSlot = namedSlots['Mask'];
const shouldApplySlot = typeof namedSlot === 'string' && namedSlot.trim().length > 0;
const hasChildrenDefault = Object.prototype.hasOwnProperty.call(componentDefaultsForStory, 'children');

const defaults = {
  ...componentDefaultsForStory,
  ...(shouldApplySlot && !hasChildrenDefault ? { children: createSlotSnippet(namedSlot) } : {})
};

const render = (args: Record<string, unknown>) => ({
  Component: Mask,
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
  title: 'DaisyUI/Components/Utility/Mask',
  id: 'components-mask',
  component: Mask,
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof Mask>;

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

export const StyleMaskSquircle: StoryObj = {
  name: 'Style: Mask Squircle',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'mask-squircle' )
  }
};

export const StyleMaskHeart: StoryObj = {
  name: 'Style: Mask Heart',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'mask-heart' )
  }
};

export const StyleMaskHexagon: StoryObj = {
  name: 'Style: Mask Hexagon',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'mask-hexagon' )
  }
};

export const StyleMaskHexagon2: StoryObj = {
  name: 'Style: Mask Hexagon 2',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'mask-hexagon-2' )
  }
};

export const StyleMaskDecagon: StoryObj = {
  name: 'Style: Mask Decagon',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'mask-decagon' )
  }
};

export const StyleMaskPentagon: StoryObj = {
  name: 'Style: Mask Pentagon',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'mask-pentagon' )
  }
};

export const StyleMaskDiamond: StoryObj = {
  name: 'Style: Mask Diamond',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'mask-diamond' )
  }
};

export const StyleMaskSquare: StoryObj = {
  name: 'Style: Mask Square',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'mask-square' )
  }
};

export const StyleMaskCircle: StoryObj = {
  name: 'Style: Mask Circle',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'mask-circle' )
  }
};

export const StyleMaskStar: StoryObj = {
  name: 'Style: Mask Star',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'mask-star' )
  }
};

export const StyleMaskStar2: StoryObj = {
  name: 'Style: Mask Star 2',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'mask-star-2' )
  }
};

export const StyleMaskTriangle: StoryObj = {
  name: 'Style: Mask Triangle',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'mask-triangle' )
  }
};

export const StyleMaskTriangle2: StoryObj = {
  name: 'Style: Mask Triangle 2',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'mask-triangle-2' )
  }
};

export const StyleMaskTriangle3: StoryObj = {
  name: 'Style: Mask Triangle 3',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'mask-triangle-3' )
  }
};

export const StyleMaskTriangle4: StoryObj = {
  name: 'Style: Mask Triangle 4',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'mask-triangle-4' )
  }
};

export const ModifierMaskHalf1: StoryObj = {
  name: 'Modifier: Mask Half 1',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'mask-half-1' )
  }
};

export const ModifierMaskHalf2: StoryObj = {
  name: 'Modifier: Mask Half 2',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'mask-half-2' )
  }
};

export const CombinedShowcase: StoryObj = {
  name: 'Combined Showcase',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'mask-squircle mask-half-1' )
  }
};
