import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import * as components from '../components';
import * as collections from '../collections';

const snippet = (markup: string) =>
  createRawSnippet(() => ({ render: () => `<span data-snippet>${markup}</span>` }));

const propsByName: Record<string, Record<string, unknown>> = {
  Button: { variant: 'primary', size: 'sm', class: 'qa-component' },
  Checkbox: { checked: false },
  Dropdown: {
    open: true,
    placement: 'bottom',
    summary: createRawSnippet(() => ({ render: () => '<span>Open</span>' }))
  },
  Drawer: { direction: 'horizontal' },
  Hero: { class: 'hero bg-base-200' },
  Input: { type: 'text', placeholder: 'smoke input' },
  Label: { for: 'smoke-input' },
  Link: { href: '#' },
  Modal: { open: true, 'aria-label': 'smoke modal' },
  Navbar: { class: 'bg-base-200' },
  Select: {},
  Table: { size: 'sm' },
  Tabs: { size: 'sm', style: 'box', placement: 'top' },
  TabsPanel: {},
  Tooltip: { content: createRawSnippet(() => ({ render: () => '<span>Smoke help</span>' })), open: true },
  Toggle: { checked: true },
  TextRotate: { strings: ['alpha', 'beta'] },
  FormField: { class: 'form-control w-full' },
  SidebarLayout: { class: 'bg-base-200' },
  AppShell: {},
  ProductCard: { class: 'card card-bordered' },
  ConfirmDialog: { open: true, body: createRawSnippet(() => ({ render: () => '<span>Confirm?</span>' })) }
};

const slotsByName: Record<string, string> = {
  AccordionGroup: '<div class="collapse"><div class="collapse-title">Item one</div><div class="collapse-content"><p>details</p></div></div>',
  AvatarGroup: '<div class="avatar placeholder"><div class="bg-neutral text-neutral-content rounded-full w-8"><span>AB</span></div></div>',
  ButtonGroup: '<button class="btn btn-sm">A</button><button class="btn btn-sm">B</button>',
  Card: '<div class="card-body"><h2 class="card-title">Card</h2><p>Demo</p></div>',
  ChatMessage: '<div class="chat-bubble">Hello</div>',
  ChatThread: '<div class="chat chat-start"><div class="chat-bubble">Hi</div></div>',
  ConfirmDialog: '<p>Confirm?</p>',
  DefinitionList: '<dl><div><dt>Term</dt><dd>Value</dd></div></dl>',
  Dropdown: '<li><a href="#">Item</a></li>',
  EmptyState: '<h2>Nothing loaded</h2>',
  FilterBar: '<input class="input input-bordered" />',
  Footer: '<p>Footer</p>',
  FormField: '<label>Email</label><input class="input input-bordered" />',
  HelpTooltip: '<a href="#">help</a>',
  Hero: '<h2 class="text-xl">Hero</h2><p>demo</p>',
  IconButton: '<button class="btn btn-sm">Icon</button>',
  ImageCarousel: '<img alt="one" src="/test.svg" /><img alt="two" src="/test.svg" />',
  InputGroup: '<button class="btn btn-sm">A</button><input class="input input-bordered" />',
  List: '<li>One</li><li>Two</li>',
  MenuWithSubmenus: '<li><a>Item</a><ul><li><a>Sub</a></li></ul></li>',
  Modal: '<p>Smoke modal</p>',
  NavMenu: '<a>Home</a><a>About</a>',
  PageHeader: '<h1>Page title</h1>',
  ProductCard: '<h3>Product</h3><p>Preview</p>',
  ProfileDropdown: '<li><a>Profile</a></li>',
  SearchBox: '<input class="input input-bordered" placeholder="Search" />',
  SelectField: '<label>Field</label>',
  SettingsList: '<li>Setting A</li>',
  SidebarLayout: '<div>Main content</div>',
  SidebarMenu: '<li><a>Item</a></li>',
  SpeedDial: '<button>+</button>',
  StatsCard: '<div class="stat-title">Sales</div><div class="stat-value">120</div>',
  StatsGrid: '<div class="stat"><div class="stat-title">Users</div><div class="stat-value">33</div></div>',
  TextareaField: '<label>Bio</label>',
  TabsPanel: '<h3>Panel one</h3><p>Panel</p>',
  Textarea: '<p>Bio text</p>',
  Table: '<thead><tr><th>Name</th></tr></thead><tbody><tr><td>demo</td></tr></tbody>',
  Toaster: '<div class="toast-item">Done</div>',
  Tooltip: '<button class="btn btn-xs">Tooltip target</button>',
  ValidationMessage: '<p>Looks good</p>',
  InlineFormRow: '<label>Name</label><input class="input input-bordered" />',
  Button: '<span>Click</span>',
  Input: '<span>input wrapper</span>',
  TextRotate: '<span class="rotate">item one item two item three</span>'
};

const allComponents: Array<[string, unknown]> = [...Object.entries(components), ...Object.entries(collections)];

describe('all components and recipes render', () => {
  it.each(allComponents)('renders %s', (_, component) => {
    expect(component).toBeTruthy();
  });

  for (const [name, component] of allComponents) {
    it(`renders smoke fixture for ${name}`, () => {
      const props = {
        ...(propsByName[name] ?? {}),
        class: `${((propsByName[name] ?? {}).class as string | undefined) ?? ''} qa-smoke-${name.toLowerCase()}`.trim()
      };

      const markup = slotsByName[name];

      const { container } = render(component as never, {
        props: {
          ...props,
          ...(markup ? { children: snippet(markup) } : {})
        }
      });

      expect(container.firstElementChild).toBeTruthy();
    });
  }
});
