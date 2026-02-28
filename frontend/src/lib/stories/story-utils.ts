import StoryRenderer from './StoryRenderer.svelte';
import type { Meta, StoryObj } from '@storybook/svelte';
import { componentDefaults, namedSlots, type ComponentArgMap } from './fixtures';

const inferControl = (value: unknown) => {
  if (typeof value === 'boolean') {
    return { control: 'boolean' };
  }

  if (typeof value === 'number') {
    return { control: 'number' };
  }

  if (typeof value === 'string') {
    return { control: 'text' };
  }

  return { control: false };
};

export const createStoryMeta = ({
  section,
  name,
  component
}: {
  section: 'Components' | 'Collections';
  name: string;
  component: unknown;
}) => {
  const defaultArgs = componentDefaults[name] ?? {};

  const argTypes = Object.fromEntries(
    Object.entries(defaultArgs).map(([key, value]) => [key, inferControl(value)])
  ) as Record<string, unknown>;

  return {
    title: `${section}/${name}`,
    component,
    tags: ['autodocs'],
    args: defaultArgs,
    argTypes
  } as Meta<unknown>;
};

export const createStoryCases = ({
  name,
  component
}: {
  name: string;
  component: unknown;
}) => {
  const defaults = (componentDefaults[name] ?? {}) as Record<string, unknown>;
  const slotContent = namedSlots[name] ?? '';

  const render = (args: Record<string, unknown>) => ({
    Component: StoryRenderer,
    props: {
      component,
      props: args as ComponentArgMap,
      slotContent
    }
  });

  const baseArgs = {
    ...defaults
  } as Record<string, unknown>;

  const defaultStory: StoryObj = {
    render,
    args: baseArgs,
    name: 'Default'
  };

  const playground: StoryObj = {
    ...defaultStory,
    name: 'Playground',
    args: {
      ...baseArgs
    }
  };

  return { defaultStory, playground };
};
