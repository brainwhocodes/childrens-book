import { describe, expect, it } from 'vitest';
import { createRawSnippet } from 'svelte';
import { render } from '@testing-library/svelte';
import FormField from '../FormField.svelte';
import ProductCard from '../ProductCard.svelte';
import ButtonGroup from '../ButtonGroup.svelte';
import StatsGrid from '../StatsGrid.svelte';

const createSnippet = (markup: string) =>
  createRawSnippet(() => ({ render: () => `<span data-snippet>${markup}</span>` }));

describe('collection components', () => {
  it('FormField renders the form-control wrapper class', () => {
    const { container } = render(FormField, {
      props: {
        label: createSnippet('<span>Email</span>'),
        children: createSnippet('<input class="input input-bordered" />')
      }
    });

    const root = container.querySelector('.form-control');
    expect(root).toBeTruthy();
    expect(root).toHaveClass('form-control', 'w-full');
  });

  it('ProductCard wraps child content', () => {
    const { container, getByText } = render(ProductCard, {
      props: {
        children: createSnippet('<h3>Product title</h3>')
      }
    });

    expect(container.querySelector('.card')).toBeTruthy();
    expect(getByText('Product title')).toBeInTheDocument();
  });

  it('ButtonGroup preserves join layout classes', () => {
    const { container } = render(ButtonGroup, {
      props: {
        children: createSnippet('<button class="btn">One</button><button class="btn">Two</button>')
      }
    });

    const group = container.querySelector('.join');
    expect(group).toBeTruthy();
    expect(group).toHaveClass('join', 'join-horizontal');
  });

  it('StatsGrid exposes its stats wrapper class', () => {
    const { container } = render(StatsGrid, {
      props: {}
    });
    expect(container.querySelector('.stats')).toBeTruthy();
  });
});
