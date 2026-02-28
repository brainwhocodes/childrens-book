import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import Button from '../Button.svelte';
import Input from '../Input.svelte';
import Dropdown from '../Dropdown.svelte';
import Card from '../Card.svelte';
import Modal from '../Modal.svelte';
import Table from '../Table.svelte';
import Tabs from '../Tabs.svelte';
import Drawer from '../Drawer.svelte';

const createSnippet = (markup: string) =>
  createRawSnippet(() => ({ render: () => `<span data-snippet>${markup}</span>` }));

describe('primitive components', () => {
  it('Button applies variants and utility classes', () => {
    const { container } = render(Button, {
      props: {
        variant: 'primary',
        size: 'lg',
        outline: true,
        class: 'qa-button',
        children: createSnippet('Primary action')
      }
    });

    const button = container.querySelector('button');
    expect(button).toBeTruthy();
    expect(button).toHaveClass('btn', 'btn-primary', 'btn-lg', 'btn-outline', 'qa-button');
  });

  it('Input forwards value and class variants', () => {
    const { getByRole } = render(Input, {
      props: {
        placeholder: 'Type here',
        size: 'sm',
        bordered: false,
        class: 'qa-input'
      }
    });

    const input = getByRole('textbox');
    expect(input).toHaveClass('input', 'input-sm', 'qa-input');
    expect(input).not.toHaveClass('input-bordered');
  });

  it('Dropdown handles controlled open state via props', () => {
    const { container } = render(Dropdown, {
      props: {
        open: true,
        placement: 'bottom',
        hover: true,
        closeOnClick: true,
        class: 'qa-dropdown',
        summary: createSnippet('Menu'),
        children: createSnippet('<li><a>Action</a></li>')
      }
    });

    const dropdown = container.querySelector('.dropdown');
    expect(dropdown).toBeTruthy();
    expect(dropdown).toHaveClass('dropdown-hover', 'dropdown-bottom', 'qa-dropdown');

    const summary = container.querySelector('summary');
    expect(summary).toBeTruthy();
  });

  it('Card applies size and root class', () => {
    const { container } = render(Card, {
      props: {
        size: 'lg',
        class: 'qa-card',
        children: createSnippet('<p>Product</p>')
      }
    });

    expect(container.querySelector('.card')).toHaveClass('card-lg', 'qa-card');
  });

  it('Table applies size and layout modifiers', () => {
    const { container } = render(Table, {
      props: {
        direction: 'vertical',
        size: 'sm',
        bordered: true,
        pinCols: true,
        class: 'qa-table',
        children: createSnippet('<thead><tr><th>col</th></tr></thead><tbody><tr><td>A</td></tr></tbody>')
      }
    });

    const table = container.querySelector('table');
    expect(table).toBeTruthy();
    expect(table).toHaveClass('table', 'table-sm', 'table-zebra', 'table-pin-cols');
    expect(container.firstElementChild).toHaveClass('overflow-x-auto', 'qa-table');
  });

  it('Tabs render tab shell and class variants', () => {
    const { container } = render(Tabs, {
      props: {
        size: 'sm',
        style: 'box',
        placement: 'bottom',
        class: 'qa-tabs',
        children: createSnippet('<a class="tab">One</a><a class="tab">Two</a>')
      }
    });

    const tabs = container.querySelector('.tabs');
    expect(tabs).toBeTruthy();
    expect(tabs).toHaveClass('tabs', 'tabs-sm', 'tabs-box', 'tabs-bottom', 'qa-tabs');
  });

  it('Modal open state toggles modal-open class', () => {
    const { container } = render(Modal, {
      props: {
        open: true,
        class: 'qa-modal',
        children: createSnippet('<p>Modal sample</p>')
      }
    });

    const dialog = container.querySelector('dialog');
    expect(dialog).toHaveClass('modal', 'modal-open', 'qa-modal');
  });

  it('Drawer forwards direction and size modifiers', () => {
    const { container } = render(Drawer, {
      props: {
        direction: 'horizontal',
        size: 'md',
        variant: 'hover',
        class: 'qa-drawer'
      }
    });

    const drawer = container.querySelector('.drawer');
    expect(drawer).toBeTruthy();
    expect(drawer).toHaveClass('drawer', 'drawer-hover', 'qa-drawer');
    expect(drawer).not.toHaveClass('drawer-vertical');
  });
});
