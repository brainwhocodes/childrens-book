import { createRawSnippet } from 'svelte';

export const createSlotSnippet = (markup: string) =>
  createRawSnippet(() => ({ render: () => markup }));

export type ComponentArgMap = Record<string, unknown>;

export const namedSlots: Record<string, string> = {
    Accordion: '<div class="collapse"><input type="checkbox" checked /><div class="collapse-title">Item</div><div class="collapse-content">Content</div></div>',
    Alert: '<span>Heads up</span>',
    Avatar: '',
    AvatarGroup:
      '<div class="avatar"><div class="w-12"><img src="https://placehold.co/48x48?text=A" alt="Avatar A" /></div></div>' +
      '<div class="avatar"><div class="w-12"><img src="https://placehold.co/48x48?text=B" alt="Avatar B" /></div></div>' +
      '<div class="avatar"><div class="w-12"><img src="https://placehold.co/48x48?text=C" alt="Avatar C" /></div></div>',
    Badge: '<span class="badge badge-primary">5</span>',
    BeforeAfterImage:
      '<div class="relative h-52 overflow-hidden rounded-box border border-base-300 shadow-sm">' +
      '<img src="https://img.daisyui.com/images/stock/photo-1557683311-eac922347aa1.webp" alt="Before" class="absolute inset-0 h-full w-full object-cover" />' +
      '<div class="absolute inset-y-0 left-0 top-0 h-full overflow-hidden" style="width: 60%;">' +
      '<img src="https://img.daisyui.com/images/stock/photo-1522778119026-d647f0596c22.webp" alt="After" class="h-full w-full object-cover" />' +
      '</div>' +
      '<div class="absolute inset-y-0 w-0.5 bg-white" style="left: 60%;"></div>' +
      '<input type="range" min="10" max="90" value="60" class="range range-primary range-sm w-full absolute left-0 right-0 bottom-2 px-4 pointer-events-none opacity-80" aria-label="Image comparison handle" />' +
      '</div>',
    Breadcrumbs: '<ul><li><a>Home</a></li><li><a>Section</a></li></ul>',
    Button: '<span>Primary</span>',
    ButtonGroup: '<button class="btn btn-sm">A</button><button class="btn btn-sm">B</button>',
    Calendar: '',
    Card:
      '<figure><img src="https://img.daisyui.com/images/stock/photo-1557683311-eac922347aa1.webp" alt="Card cover" /></figure>' +
      '<div class="card-body"><h2 class="card-title">Mountain trip</h2><p>Fresh mountain air and scenic views.</p><div class="card-actions justify-end"><button class="btn btn-primary btn-sm">Book</button></div></div>',
    Carousel:
      '<div id="slide1" class="carousel-item relative w-full">' +
      '<img src="https://img.daisyui.com/images/stock/photo-1625726411847-8cbb60cc71e6.webp" class="w-full" />' +
      '<div class="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">' +
      '<a href="#slide4" class="btn btn-circle"></a><a href="#slide2" class="btn btn-circle"></a>' +
      '</div></div>' +
      '<div id="slide2" class="carousel-item relative w-full">' +
      '<img src="https://img.daisyui.com/images/stock/photo-1609621838510-5ad474b7d25d.webp" class="w-full" />' +
      '<div class="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">' +
      '<a href="#slide1" class="btn btn-circle"></a><a href="#slide3" class="btn btn-circle"></a>' +
      '</div></div>' +
      '<div id="slide3" class="carousel-item relative w-full">' +
      '<img src="https://img.daisyui.com/images/stock/photo-1414694762283-acccc27bca85.webp" class="w-full" />' +
      '<div class="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">' +
      '<a href="#slide2" class="btn btn-circle"></a><a href="#slide4" class="btn btn-circle"></a>' +
      '</div></div>' +
      '<div id="slide4" class="carousel-item relative w-full">' +
      '<img src="https://img.daisyui.com/images/stock/photo-1665553365602-b2fb8e5d1707.webp" class="w-full" />' +
      '<div class="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">' +
      '<a href="#slide3" class="btn btn-circle"></a><a href="#slide1" class="btn btn-circle"></a>' +
      '</div></div>',
    Chat: '<div class="chat-bubble">Hello</div>',
    ChatMessage: '<div class="chat chat-start"><div class="chat-bubble">Hello</div></div>',
    ChatThread: '<div class="chat chat-start"><div class="chat-bubble">Hello</div></div>',
    Checkbox: '<span>Checkbox label</span>',
    ConfirmDialog: '<p>Confirm?</p>',
    Collapse: '<div>Collapse row</div>',
    Countdown: '',
    DefinitionList: '<dl><div><dt>Term</dt><dd>Value</dd></div></dl>',
    Diff: '<pre>Before</pre><pre>After</pre>',
    Divider: 'OR',
    Dropdown: '<ul class="menu menu-sm bg-base-100 rounded-box z-10 w-52 p-2 shadow"><li><a>Profile</a></li><li><a>Sign out</a></li></ul>',
    DropdownMenu: '<ul class="dropdown-content menu bg-base-100 rounded-box z-10 w-52 p-2 shadow gap-1"><li><a>Profile</a></li><li><a>Settings</a></li><li><a>Sign out</a></li><li><a class="justify-between">Notification <span class="badge">5</span></a></li></ul>',
    Dock: '<li><button class="dock-item btn btn-xs">Dock</button></li>',
    Drawer:
      '<input id="drawer-sample" type="checkbox" class="drawer-toggle" checked />' +
      '<div class="drawer-content">' +
      '<div class="p-4 bg-base-100 rounded-box">Main drawer content</div>' +
      '</div>' +
      '<div class="drawer-side">' +
      '<label for="drawer-sample" class="drawer-overlay"></label>' +
      '<ul class="menu p-4 w-72 bg-base-200 text-base-content">' +
      '<li><a>Inbox</a></li>' +
      '<li><a>Projects</a></li>' +
      '<li><a>Reports</a></li>' +
      '</ul>' +
      '</div>',
    EmptyState: '<h2>Nothing loaded</h2>',
    Fab: '<button class="btn btn-circle btn-secondary">A</button><button class="btn btn-circle btn-info">B</button>',
    Fieldset: '<label>Field</label><input class="input input-bordered" />',
    FileInput: '',
    Filter: '<input class="input input-bordered input-sm" placeholder="Filter" />',
    FilterBar: '<input class="input input-bordered input-sm" placeholder="Filter" />',
    Footer: '<p>Footer</p>',
    AppShell:
      '<input id="app-shell-drawer" type="checkbox" class="drawer-toggle" checked />' +
      '<div class="drawer-content">' +
      '<div class="navbar bg-base-200 rounded-box px-4"><a class="btn btn-ghost text-lg">🏡 Home</a><a class="btn btn-ghost text-lg">Library</a><a class="btn btn-ghost text-lg ml-auto">Settings</a></div>' +
      '<div class="p-4 bg-base-100 rounded-box mt-4"><h3 class="font-medium">Main workspace</h3><p class="text-sm opacity-70">AppShell preview content area.</p></div>' +
      '</div>' +
      '<div class="drawer-side">' +
      '<label for="app-shell-drawer" class="drawer-overlay"></label>' +
      '<ul class="menu p-4 w-72 bg-base-100 text-base-content">' +
      '<li><a>Dashboard</a></li>' +
      '<li><a>Projects</a></li>' +
      '<li><a>Reports</a></li>' +
      '</ul>' +
      '</div>',
    FormField: '<label class="label"><span class="label-text">Email</span></label><input class="input input-bordered w-full" placeholder="you@example.com" />',
    FloatingLabel: '<span class="floating-label">Label</span>',
    Hero: '<p>Hero content preview</p>',
    Hover3D:
      '<figure class="max-w-60 rounded-2xl">' +
      '<img src="https://img.daisyui.com/images/stock/creditcard.webp" alt="3D card" />' +
      '</figure>' +
      '<div></div>' +
      '<div></div>' +
      '<div></div>' +
      '<div></div>' +
      '<div></div>' +
      '<div></div>' +
      '<div></div>' +
      '<div></div>',
    HoverGallery:
      '<img src="https://placehold.co/240x240?text=1" alt="Gallery 1" />' +
      '<img src="https://placehold.co/240x240?text=2" alt="Gallery 2" />' +
      '<img src="https://placehold.co/240x240?text=3" alt="Gallery 3" />' +
      '<img src="https://placehold.co/240x240?text=4" alt="Gallery 4" />',
    HelpTooltip: '<a href="#">help</a>',
    IconButton: '<button class="btn btn-sm">Icon</button>',
    ImageCarousel:
      '<div id="image-carousel-1" class="carousel-item relative w-full">' +
      '<img alt="One" src="https://img.daisyui.com/images/stock/photo-1545239351-1141bd82e8a6.webp" class="w-full" />' +
      '</div>' +
      '<div id="image-carousel-2" class="carousel-item relative w-full">' +
      '<img alt="Two" src="https://img.daisyui.com/images/stock/photo-1633332755192-727a05c4013d.webp" class="w-full" />' +
      '</div>' +
      '<div id="image-carousel-3" class="carousel-item relative w-full">' +
      '<img alt="Three" src="https://img.daisyui.com/images/stock/photo-1489515217757-5fd1be406fef.webp" class="w-full" />' +
      '</div>' +
      '<div id="image-carousel-4" class="carousel-item relative w-full">' +
      '<img alt="Four" src="https://img.daisyui.com/images/stock/photo-1522202176988-66273c2fd55f.webp" class="w-full" />' +
      '</div>' +
      '<div class="flex w-full justify-center gap-2 py-2">' +
      '<a href="#image-carousel-1" class="btn btn-xs">1</a>' +
      '<a href="#image-carousel-2" class="btn btn-xs">2</a>' +
      '<a href="#image-carousel-3" class="btn btn-xs">3</a>' +
      '<a href="#image-carousel-4" class="btn btn-xs">4</a>' +
      '</div>',
    InlineFormRow: '<label>Field</label><input class="input input-bordered" />',
    Indicator: '<span>12</span>',
    Input: '',
    InputGroup: '<input class="input input-bordered input-sm" placeholder="Type..." />',
    Join: '<button class="btn btn-sm">A</button><button class="btn btn-sm">B</button>',
    Kbd: '<kbd>Cmd</kbd>',
    Label: '<span>Label</span>',
    Link: '<a href="#">Link</a>',
    List:
      '<li class="p-4 pb-2 text-xs opacity-60 tracking-wide">Most played songs this week</li>' +
      '<li class="list-row"><div><img class="size-10 rounded-box" src="https://img.daisyui.com/images/profile/demo/1@94.webp"/></div><div><div>Dio Lupa</div><div class="text-xs uppercase font-semibold opacity-60">Remaining Reason</div></div><button class="btn btn-square btn-ghost"><svg class="size-[1.2em]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g stroke-linejoin="round" stroke-linecap="round" stroke-width="2" fill="none" stroke="currentColor"><path d="M6 3L20 12 6 21 6 3z"></path></g></svg></button><button class="btn btn-square btn-ghost"><svg class="size-[1.2em]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g stroke-linejoin="round" stroke-linecap="round" stroke-width="2" fill="none" stroke="currentColor"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></g></svg></button>' +
      '<li class="list-row"><div><img class="size-10 rounded-box" src="https://img.daisyui.com/images/profile/demo/4@94.webp"/></div><div><div>Ellie Beilish</div><div class="text-xs uppercase font-semibold opacity-60">Bears of a fever</div></div><button class="btn btn-square btn-ghost"><svg class="size-[1.2em]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g stroke-linejoin="round" stroke-linecap="round" stroke-width="2" fill="none" stroke="currentColor"><path d="M6 3L20 12 6 21 6 3z"></path></g></svg></button><button class="btn btn-square btn-ghost"><svg class="size-[1.2em]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g stroke-linejoin="round" stroke-linecap="round" stroke-width="2" fill="none" stroke="currentColor"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></g></svg></button>' +
      '<li class="list-row"><div><img class="size-10 rounded-box" src="https://img.daisyui.com/images/profile/demo/3@94.webp"/></div><div><div>Sabrino Gardener</div><div class="text-xs uppercase font-semibold opacity-60">Cappuccino</div></div><button class="btn btn-square btn-ghost"><svg class="size-[1.2em]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g stroke-linejoin="round" stroke-linecap="round" stroke-width="2" fill="none" stroke="currentColor"><path d="M6 3L20 12 6 21 6 3z"></path></g></svg></button><button class="btn btn-square btn-ghost"><svg class="size-[1.2em]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g stroke-linejoin="round" stroke-linecap="round" stroke-width="2" fill="none" stroke="currentColor"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></g></svg></button>',
    Loading: '<span>Loading</span>',
    Mask: '<img src="https://placehold.co/120x120" alt="masked" class="w-12" />',
    Menu: '<li><a>Item one</a></li><li><a>Item two</a></li>',
    MenuWithSubmenus: '<li><a>Item</a><ul><li><a>Sub</a></li></ul></li>',
    NavMenu: '<div class="navbar-start"><button class="btn btn-ghost btn-sm">Home</button><button class="btn btn-ghost btn-sm">Docs</button></div><div class="navbar-center"><a class="btn btn-ghost btn-sm">Profile</a></div><div class="navbar-end"><button class="btn btn-outline btn-sm">Logout</button></div>',
    MockupBrowser: '<p>Browser</p>',
    MockupCode: '<pre>const x = 1;</pre>',
    MockupPhone: '<p>Phone</p>',
    MockupWindow: '<p>Window</p>',
    Modal: '<h3 class="font-medium">Modal preview</h3><p>Open content from the docs harness.</p>',
    Navbar: '<a class="btn btn-ghost btn-sm">Navbar slot fallback</a>',
    Pagination: '<span>1</span><span>2</span><span>3</span>',
    PresenceBadge: '<span>AM</span>',
    ProductCard: '<h3>Product</h3><p>Preview</p>',
    ProfileDropdown: '<li><a>Profile</a></li>',
    Progress: 'Progress',
    DataTable: '<thead><tr><th>Col</th></tr></thead><tbody><tr><td>Value</td></tr></tbody>',
    AccordionGroup: '<div>Section A</div><div>Section B</div>',
    PageHeader: '<h1>Page Header</h1>',
    RadialProgress: '',
    Radio: '',
    Range: '',
    Rating: '',
    SearchBox: '<input class="input input-bordered" placeholder="Search" />',
    Select: '<option>One</option><option>Two</option>',
    SelectField: '<label>Field</label>',
    SettingsList: '<li>Setting A</li>',
    SidebarLayout: '<div>Main content</div>',
    SidebarMenu: '<li><a>Side 1</a></li><li><a>Side 2</a></li>',
    SpeedDial: '<div class="flex flex-col-reverse gap-2 items-center"><button class="btn btn-circle btn-primary btn-sm">Action 1</button><button class="btn btn-circle btn-secondary btn-sm">Action 2</button><button class="btn btn-circle btn-accent btn-sm">Action 3</button></div>',
    StatsCard: '<div class="stat-title">Sales</div><div class="stat-value">120</div>',
    StatsGrid: '<div class="stat"><div class="stat-title">Users</div><div class="stat-value">33</div></div>',
    Status: '<span>Status</span>',
    Steps: '<li class="step step-primary">Step 1</li><li class="step">Step 2</li>',
    Swap: '',
    Stack: '<div class="stack"><button class="btn btn-sm">A</button><button class="btn btn-sm">B</button></div>',
    Table: '<thead><tr><th>Col A</th><th>Col B</th></tr></thead><tbody><tr><td>Alpha</td><td>One</td></tr><tr><td>Beta</td><td>Two</td></tr></tbody>',
    Tabs: '<a class="tab">Home</a><a class="tab tab-active">Profile</a>',
    TabsPanel: '<h3>Panel one</h3><p>Panel</p>',
    Stat: '<div class="stat"><div class="stat-title">Sales</div><div class="stat-value">120</div></div>',
    Skeleton: '',
    TextRotate:
      '<h2 class="text-4xl font-semibold">' +
      '<span>Creative ideas</span>' +
      '<span>Bright UIs</span>' +
      '<span>Fast delivery</span>' +
      '</h2>',
    Textarea: '<p>Bio text</p>',
    TextareaField: '<p>Bio text</p>',
    Timeline: '<li><div class="timeline-start timeline-box">Start</div><div class="timeline-middle">•</div><div class="timeline-end timeline-box">Mid</div><div class="timeline-end timeline-box">End</div></li>',
    Toast: '<div class="alert alert-info">Toast preview</div>',
    Toaster: '<div class="toast-item">Done</div>',
    Toggle: '<span>On/Off</span>',
    Tooltip: '<button class="btn btn-soft btn-primary btn-sm">Hover me</button>',
    Toolbar: '<button class="btn btn-sm">A</button><button class="btn btn-sm">B</button>',
    ThemeController: '<span>Theme</span>',
    ValidationMessage: '<p>Looks good</p>',
    Validator: '<p>Field valid</p>'
  };

export const componentDefaults: Record<string, Record<string, unknown>> = {
    Accordion: { class: 'collapse-plus' },
    Alert: { color: 'info', style: 'soft' },
    Avatar: {
      class: 'avatar',
      size: 'md',
      presence: 'online',
      src: 'https://placehold.co/96x96?text=AB',
      alt: 'Preview avatar'
    },
    Badge: {},
    Breadcrumbs: { class: 'text-sm' },
    Button: { variant: 'primary', size: 'sm' },
    ButtonGroup: {},
    Card: { class: 'bg-base-100 card-bordered w-full' },
    Chat: { side: 'start' },
    ChatMessage: {},
    ChatThread: {},
    Checkbox: { labelPosition: 'left' },
    Collapse: {},
    Countdown: { value: 15, style: 'block', class: 'text-4xl' },
    DefinitionList: {},
    Diff: {},
    Divider: { class: 'w-full', variant: 'primary' },
    Dropdown: {
      open: true,
      placement: 'bottom',
      summary: createSlotSnippet('<span>Open</span>'),
      class: 'dropdown-end',
      closeOnClick: true
    },
    DropdownMenu: { class: 'dropdown-end' },
    Drawer: { class: 'drawer-mobile' },
    FileInput: { class: 'w-full' },
    FilterBar: {},
    FormField: { class: 'w-full' },
    Footer: {},
    Hero: { class: 'bg-base-200' },
    IconButton: {},
    ImageCarousel: { class: 'w-full' },
    Input: { type: 'text', placeholder: 'Search' },
    InputGroup: {},
    Join: {},
    Kbd: {},
    Link: { href: '#' },
    List: { class: 'list bg-base-100 rounded-box shadow-md w-full' },
    MenuWithSubmenus: {},
    Modal: { open: true, closeOnBackdrop: false },
    Navbar: {
      class: 'bg-base-200 rounded-box',
      start: createSlotSnippet(
        '<button class="btn btn-ghost btn-sm">Home</button><button class="btn btn-ghost btn-sm">Docs</button>'
      ),
      center: createSlotSnippet(
        '<a class="font-semibold">daisyUI</a>'
      ),
      end: createSlotSnippet(
        '<button class="btn btn-primary btn-sm">Get started</button>'
      )
    },
    Pagination: {},
    PresenceBadge: {},
    ProductCard: { class: 'card bg-base-100 p-4' },
    Progress: { value: 70 },
    RadialProgress: { value: 72, size: '3rem', thickness: '0.4rem' },
    Radio: { checked: true },
    Rating: { count: 5 },
    Select: {},
    SelectField: {},
    StatsCard: {},
    StatsGrid: {},
    Status: { size: 'sm', variant: 'primary' },
    Steps: {},
    Stack: {},
    Stat: {
      title: createSlotSnippet('Sales'),
      value: createSlotSnippet('120'),
      desc: createSlotSnippet('Last 30 days')
    },
    Skeleton: { class: 'h-6 w-40' },
    Table: {},
    Tabs: { size: 'sm', style: 'box' },
    TabsPanel: {},
    Textarea: { placeholder: 'Type here' },
    TextRotate: { duration: 2000, childCount: 3, clampLines: 1 },
    TextareaField: { placeholder: 'Bio text' },
    Timeline: {
      direction: 'vertical',
      class: 'w-full',
      children: createSlotSnippet(
        '<li><div class="timeline-start timeline-box">2024-01-01</div><div class="timeline-middle">✅</div><div class="timeline-end">Signed up</div></li>' +
          '<li><div class="timeline-start timeline-box">2024-01-03</div><div class="timeline-middle">✅</div><div class="timeline-end">Connected</div></li>' +
          '<li><div class="timeline-start timeline-box">2024-01-06</div><div class="timeline-middle">✅</div><div class="timeline-end">Launched</div></li>'
      )
    },
    Toast: { open: true, placement: 'top' },
    Toggle: { checked: true },
    Tooltip: { open: true, content: createSlotSnippet('<span>Helpful tip</span>'), placement: 'bottom' },
    AppShell: { class: 'drawer-mobile' },
    BeforeAfterImage: { class: 'w-full' },
    DataTable: {},
    EmptyState: {},
    HelpTooltip: {},
    InlineFormRow: {},
    AccordionGroup: {},
    NavMenu: { class: 'bg-base-200 rounded-box px-4' },
    PageHeader: {},
    SearchBox: {},
    SettingsList: {},
    SidebarLayout: { class: 'bg-base-200' },
    SidebarMenu: {},
    SpeedDial: { class: 'fab-open' },
    Toaster: {},
    Toolbar: {},
    ValidationMessage: {},
    Validator: {},
    ConfirmDialog: { open: true, body: createSlotSnippet('<p>Confirm?</p>') },
    ProfileDropdown: {},
    AvatarGroup: { class: 'avatar-group -space-x-6' },
    Filter: {},
    FloatingLabel: {},
    MockupBrowser: {},
    MockupCode: {},
    MockupPhone: {},
    MockupWindow: {},
    Hover3D: { class: 'mx-auto' },
    HoverGallery: { class: 'max-w-60' },
    Indicator: {},
    ThemeController: {},
    Dock: {},
    Fab: {
      mainAction: createSlotSnippet('+'),
      class: 'fab-open'
    },
    Fieldset: {},
    Label: {},
    Loading: {},
    Mask: {},
    Menu: {},
    Calendar: { variant: 'vertical', date: '2025-01-15', class: 'w-72' },
    Carousel: { class: 'w-full' },
    Range: {},
    Swap: {
      on: createSlotSnippet('<span>ON</span>'),
      off: createSlotSnippet('<span>OFF</span>'),
      indeterminate: createSlotSnippet('<span>…</span>')
    }
  };
