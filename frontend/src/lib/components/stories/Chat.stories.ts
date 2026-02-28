import type { Meta, StoryObj } from '@storybook/svelte';
import { componentDefaults, createSlotSnippet, namedSlots } from '../../stories/fixtures';
import Chat from '../Chat.svelte';

const componentDefaultsForStory = componentDefaults['Chat'] ?? {};
const namedSlot = namedSlots['Chat'];
const shouldApplySlot = typeof namedSlot === 'string' && namedSlot.trim().length > 0;
const hasChildrenDefault = Object.prototype.hasOwnProperty.call(componentDefaultsForStory, 'children');

const defaults = {
  ...componentDefaultsForStory,
  ...(shouldApplySlot && !hasChildrenDefault ? { children: createSlotSnippet(namedSlot) } : {})
};

const render = (args: Record<string, unknown>) => ({
  Component: Chat,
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
  title: 'DaisyUI/Components/Data display/Chat',
  id: 'components-chat',
  component: Chat,
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof Chat>;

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

export const PlacementChatStart: StoryObj = {
  name: 'Placement: Chat Start',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'chat-start' )
  }
};

export const PlacementChatEnd: StoryObj = {
  name: 'Placement: Chat End',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'chat-end' )
  }
};

export const ColorChatBubbleNeutral: StoryObj = {
  name: 'Color: Chat Bubble Neutral',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'chat-bubble-neutral' )
  }
};

export const ColorChatBubblePrimary: StoryObj = {
  name: 'Color: Chat Bubble Primary',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'chat-bubble-primary' )
  }
};

export const ColorChatBubbleSecondary: StoryObj = {
  name: 'Color: Chat Bubble Secondary',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'chat-bubble-secondary' )
  }
};

export const ColorChatBubbleAccent: StoryObj = {
  name: 'Color: Chat Bubble Accent',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'chat-bubble-accent' )
  }
};

export const ColorChatBubbleInfo: StoryObj = {
  name: 'Color: Chat Bubble Info',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'chat-bubble-info' )
  }
};

export const ColorChatBubbleSuccess: StoryObj = {
  name: 'Color: Chat Bubble Success',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'chat-bubble-success' )
  }
};

export const ColorChatBubbleWarning: StoryObj = {
  name: 'Color: Chat Bubble Warning',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'chat-bubble-warning' )
  }
};

export const ColorChatBubbleError: StoryObj = {
  name: 'Color: Chat Bubble Error',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'chat-bubble-error' )
  }
};

export const CombinedShowcase: StoryObj = {
  name: 'Combined Showcase',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'chat-start chat-bubble-neutral' )
  }
};
