import type { Meta, StoryObj } from '@storybook/svelte';
import StoryRenderer from '../../stories/StoryRenderer.svelte';
import { componentDefaults, namedSlots } from '../../stories/fixtures';
import Avatar from './Avatar.svelte';

const defaults = componentDefaults['Avatar'] ?? {};
const slotContent = namedSlots['Avatar'] ?? '';

const render = (args: Record<string, unknown>) => ({
  Component: StoryRenderer,
  props: {
    storyComponent: Avatar,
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
  title: 'DaisyUI/Components/Data display/Avatar',
  id: 'components-avatar',
  component: Avatar,
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof Avatar>;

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

export const ModifierAvatarOnline: StoryObj = {
  name: 'Modifier: Avatar Online',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'avatar-online' )
  }
};

export const ModifierAvatarOffline: StoryObj = {
  name: 'Modifier: Avatar Offline',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'avatar-offline' )
  }
};

export const ModifierAvatarPlaceholder: StoryObj = {
  name: 'Modifier: Avatar Placeholder',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, 'avatar-placeholder' )
  }
};

