import { describe, expect, it } from 'vitest';
import { fireEvent, render } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import userEvent from '@testing-library/user-event';
import { axe } from 'vitest-axe';

import Button from '../components/Button.svelte';
import Dropdown from '../components/Dropdown.svelte';
import Input from '../components/Input.svelte';
import Link from '../components/Link.svelte';
import Modal from '../components/Modal.svelte';
import Tabs from '../components/Tabs.svelte';

const createSnippet = (markup: string) =>
  createRawSnippet(() => ({ render: () => `<span data-snippet>${markup}</span>` }));

const expectNoViolations = async (container: HTMLElement) => {
  const results = await axe(container);
  expect(results.violations).toHaveLength(0);
};

describe('a11y baseline', () => {
  it('Button has no detectable accessibility violations', async () => {
    const { container } = render(Button, {
      props: {
        variant: 'primary',
        'aria-label': 'Primary action',
        children: createSnippet('Primary action')
      }
    });

    await expectNoViolations(container);
  });

  it('Input has no detectable accessibility violations', async () => {
    const { container } = render(Input, {
      props: {
        type: 'email',
        placeholder: 'you@example.com',
        'aria-label': 'Email address'
      }
    });

    await expectNoViolations(container);
  });

  it('Link has no detectable accessibility violations', async () => {
    const { container } = render(Link, {
      props: {
        href: '/docs',
        'aria-label': 'Documentation link',
        children: createSnippet('Documentation')
      }
    });

    await expectNoViolations(container);
  });

  it('Modal has no detectable accessibility violations', async () => {
    const { container } = render(Modal, {
      props: {
        open: true,
        'aria-label': 'Demo modal',
        children: createSnippet('<p>Accessible content</p>')
      }
    });

    await expectNoViolations(container);
  });

  it('Dropdown keyboard flow has no accessibility violations', async () => {
    const user = userEvent.setup();
    const { container } = render(Dropdown, {
      props: {
        summary: createSnippet('Open'),
        open: false,
        closeOnClick: true,
        'aria-label': 'Demo dropdown',
        children: createSnippet('<ul><li><a href="#">Action</a></li><li><a href="#">Settings</a></li></ul>')
      }
    });

    const summary = container.querySelector('summary');
    expect(summary).toBeTruthy();
    if (summary) {
      await user.click(summary);
      await expectNoViolations(container);
      await user.keyboard('{Escape}');
      await expectNoViolations(container);
    }
  });

  it('Modal escape path has no accessibility violations', async () => {
    const user = userEvent.setup();
    const { container } = render(Modal, {
      props: {
        open: true,
        'aria-label': 'Accessible demo modal',
        children: createSnippet('<p>Escape closes modal</p>')
      }
    });

    const close = container.querySelector('button[aria-label="Close"]');
    if (close) {
      await fireEvent.click(close);
    }

    await user.keyboard('{Escape}');
    await expectNoViolations(container);
  });

  it('Tabs keyboard focus checks stay a11y clean', async () => {
    const user = userEvent.setup();
    const { container } = render(Tabs, {
      props: {
        size: 'sm',
        style: 'box',
        children: createSnippet('<a class="tab">One</a><a class="tab">Two</a>')
      }
    });

    await user.tab();
    await user.keyboard('{ArrowRight}');
    await expectNoViolations(container);
  });
});
