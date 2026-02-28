# daisyUI Storybook Implementation Plan (Generated)

Source: https://daisyui.com/components/ and https://daisyui.com/llms.txt
Generated: 2026-02-28

## Global status
- daisyUI pages mapped: 64
- component wrappers: 68
- collection wrappers: 37
- docs pages with local wrapper: 64
- local wrappers without a daisyUI docs page: 41

## Multi-phase implementation checklist

### Phase 1 - Form Controls
- [ ] checkbox
  - docs: https://daisyui.com/components/checkbox/
  - local wrapper: Checkbox
  - section: DaisyUI/Components/Form controls
  - story file: present
  - axis count: 3
  - variations:
  - Component: `checkbox`
  - Color: `checkbox-primary`, `checkbox-secondary`, `checkbox-accent`, `checkbox-neutral`, `checkbox-success`, `checkbox-warning`, `checkbox-info`, `checkbox-error`
  - Size: `checkbox-xs`, `checkbox-sm`, `checkbox-md`, `checkbox-lg`, `checkbox-xl`

- [ ] fieldset
  - docs: https://daisyui.com/components/fieldset/
  - local wrapper: Fieldset
  - section: DaisyUI/Components/Form controls
  - story file: present
  - axis count: 2
  - variations:
  - Component: `fieldset`, `label`
  - Parts: `fieldset-legend`

- [ ] file-input
  - docs: https://daisyui.com/components/file-input/
  - local wrapper: FileInput
  - section: DaisyUI/Components/Form controls
  - story file: present
  - axis count: 4
  - variations:
  - Component: `file-input`
  - Style: `file-input-ghost`
  - Color: `file-input-neutral`, `file-input-primary`, `file-input-secondary`, `file-input-accent`, `file-input-info`, `file-input-success`, `file-input-warning`, `file-input-error`
  - Size: `file-input-xs`, `file-input-sm`, `file-input-md`, `file-input-lg`, `file-input-xl`

- [ ] Collections wrapper: FilterBar
  - section: DaisyUI/Collections/Form controls
  - story file: present
  - local wrapper only (no daisyUI docs page)
  - variations: n/a

- [ ] Components wrapper: FloatingLabel
  - section: DaisyUI/Components/Form controls
  - story file: present
  - local wrapper only (no daisyUI docs page)
  - variations: n/a

- [ ] Collections wrapper: FormField
  - section: DaisyUI/Collections/Form controls
  - story file: present
  - local wrapper only (no daisyUI docs page)
  - variations: n/a

- [ ] Collections wrapper: InlineFormRow
  - section: DaisyUI/Collections/Form controls
  - story file: present
  - local wrapper only (no daisyUI docs page)
  - variations: n/a

- [ ] input
  - docs: https://daisyui.com/components/input/
  - local wrapper: Input
  - section: DaisyUI/Components/Form controls
  - story file: present
  - axis count: 4
  - variations:
  - Component: `input`
  - Style: `input-ghost`
  - Color: `input-neutral`, `input-primary`, `input-secondary`, `input-accent`, `input-info`, `input-success`, `input-warning`, `input-error`
  - Size: `input-xs`, `input-sm`, `input-md`, `input-lg`, `input-xl`

- [ ] Collections wrapper: InputGroup
  - section: DaisyUI/Collections/Form controls
  - story file: present
  - local wrapper only (no daisyUI docs page)
  - variations: n/a

- [ ] label
  - docs: https://daisyui.com/components/label/
  - local wrapper: Label
  - section: DaisyUI/Components/Form controls
  - story file: present
  - axis count: 1
  - variations:
  - Component: `label`, `floating-label`

- [ ] radio
  - docs: https://daisyui.com/components/radio/
  - local wrapper: Radio
  - section: DaisyUI/Components/Form controls
  - story file: present
  - axis count: 3
  - variations:
  - Component: `radio`
  - Color: `radio-neutral`, `radio-primary`, `radio-secondary`, `radio-accent`, `radio-success`, `radio-warning`, `radio-info`, `radio-error`
  - Size: `radio-xs`, `radio-sm`, `radio-md`, `radio-lg`, `radio-xl`

- [ ] range
  - docs: https://daisyui.com/components/range/
  - local wrapper: Range
  - section: DaisyUI/Components/Form controls
  - story file: present
  - axis count: 3
  - variations:
  - Component: `range`
  - Color: `range-neutral`, `range-primary`, `range-secondary`, `range-accent`, `range-success`, `range-warning`, `range-info`, `range-error`
  - Size: `range-xs`, `range-sm`, `range-md`, `range-lg`, `range-xl`

- [ ] rating
  - docs: https://daisyui.com/components/rating/
  - local wrapper: Rating
  - section: DaisyUI/Components/Form controls
  - story file: present
  - axis count: 3
  - variations:
  - Component: `rating`
  - Modifier: `rating-half`, `rating-hidden`
  - Size: `rating-xs`, `rating-sm`, `rating-md`, `rating-lg`, `rating-xl`

- [ ] Collections wrapper: SearchBox
  - section: DaisyUI/Collections/Form controls
  - story file: present
  - local wrapper only (no daisyUI docs page)
  - variations: n/a

- [ ] select
  - docs: https://daisyui.com/components/select/
  - local wrapper: Select
  - section: DaisyUI/Components/Form controls
  - story file: present
  - axis count: 4
  - variations:
  - Component: `select`
  - Style: `select-ghost`
  - Color: `select-neutral`, `select-primary`, `select-secondary`, `select-accent`, `select-info`, `select-success`, `select-warning`, `select-error`
  - Size: `select-xs`, `select-sm`, `select-md`, `select-lg`, `select-xl`

- [ ] Collections wrapper: SelectField
  - section: DaisyUI/Collections/Form controls
  - story file: present
  - local wrapper only (no daisyUI docs page)
  - variations: n/a

- [ ] textarea
  - docs: https://daisyui.com/components/textarea/
  - local wrapper: Textarea
  - section: DaisyUI/Components/Form controls
  - story file: present
  - axis count: 4
  - variations:
  - Component: `textarea`
  - Style: `textarea-ghost`
  - Color: `textarea-neutral`, `textarea-primary`, `textarea-secondary`, `textarea-accent`, `textarea-info`, `textarea-success`, `textarea-warning`, `textarea-error`
  - Size: `textarea-xs`, `textarea-sm`, `textarea-md`, `textarea-lg`, `textarea-xl`

- [ ] Collections wrapper: TextareaField
  - section: DaisyUI/Collections/Form controls
  - story file: present
  - local wrapper only (no daisyUI docs page)
  - variations: n/a

- [ ] toggle
  - docs: https://daisyui.com/components/toggle/
  - local wrapper: Toggle
  - section: DaisyUI/Components/Form controls
  - story file: present
  - axis count: 3
  - variations:
  - Component: `toggle`
  - Color: `toggle-primary`, `toggle-secondary`, `toggle-accent`, `toggle-neutral`, `toggle-success`, `toggle-warning`, `toggle-info`, `toggle-error`
  - Size: `toggle-xs`, `toggle-sm`, `toggle-md`, `toggle-lg`, `toggle-xl`

- [ ] Collections wrapper: ValidationMessage
  - section: DaisyUI/Collections/Form controls
  - story file: present
  - local wrapper only (no daisyUI docs page)
  - variations: n/a

- [ ] validator
  - docs: https://daisyui.com/components/validator/
  - local wrapper: Validator
  - section: DaisyUI/Components/Form controls
  - story file: present
  - axis count: 2
  - variations:
  - Component: `validator`
  - Part: `validator-hint`

### Phase 2 - Actions
- [ ] button
  - docs: https://daisyui.com/components/button/
  - local wrapper: Button
  - section: DaisyUI/Components/Actions
  - story file: present
  - axis count: 6
  - variations:
  - Component: `btn`
  - Color: `btn-neutral`, `btn-primary`, `btn-secondary`, `btn-accent`, `btn-info`, `btn-success`, `btn-warning`, `btn-error`
  - Style: `btn-outline`, `btn-dash`, `btn-soft`, `btn-ghost`, `btn-link`
  - Behavior: `btn-active`, `btn-disabled`
  - Size: `btn-xs`, `btn-sm`, `btn-md`, `btn-lg`, `btn-xl`
  - Modifier: `btn-wide`, `btn-block`, `btn-square`, `btn-circle`

- [ ] Collections wrapper: ButtonGroup
  - section: DaisyUI/Collections/Actions
  - story file: present
  - local wrapper only (no daisyUI docs page)
  - variations: n/a

- [ ] fab
  - docs: https://daisyui.com/components/fab/
  - local wrapper: Fab
  - section: DaisyUI/Components/Actions
  - story file: present
  - axis count: 3
  - variations:
  - Component: `fab`
  - Part: `fab-close`, `fab-main-action`
  - Modifier: `fab-flower`

- [ ] Collections wrapper: IconButton
  - section: DaisyUI/Collections/Actions
  - story file: present
  - local wrapper only (no daisyUI docs page)
  - variations: n/a

- [ ] Collections wrapper: SpeedDial
  - section: DaisyUI/Collections/Actions
  - story file: present
  - local wrapper only (no daisyUI docs page)
  - variations: n/a

- [ ] swap
  - docs: https://daisyui.com/components/swap/
  - local wrapper: Swap
  - section: DaisyUI/Components/Actions
  - story file: present
  - axis count: 4
  - variations:
  - Component: `swap`
  - Part: `swap-on`, `swap-off`, `swap-indeterminate`
  - Modifier: `swap-active`
  - Style: `swap-rotate`, `swap-flip`

### Phase 3 - Navigation
- [ ] breadcrumbs
  - docs: https://daisyui.com/components/breadcrumbs/
  - local wrapper: Breadcrumbs
  - section: DaisyUI/Components/Navigation
  - story file: present
  - axis count: 1
  - variations:
  - Component: `breadcrumbs`

- [ ] dock
  - docs: https://daisyui.com/components/dock/
  - local wrapper: Dock
  - section: DaisyUI/Components/Navigation
  - story file: present
  - axis count: 4
  - variations:
  - Component: `dock`
  - Part: `dock-label`
  - Modifier: `dock-active`
  - Size: `dock-xs`, `dock-sm`, `dock-md`, `dock-lg`, `dock-xl`

- [ ] dropdown
  - docs: https://daisyui.com/components/dropdown/
  - local wrapper: Dropdown
  - section: DaisyUI/Components/Navigation
  - story file: present
  - axis count: 4
  - variations:
  - Component: `dropdown`
  - Part: `dropdown-content`
  - Placement: `dropdown-start`, `dropdown-center`, `dropdown-end`, `dropdown-top`, `dropdown-bottom`, `dropdown-left`, `dropdown-right`
  - Modifier: `dropdown-hover`, `dropdown-open`, `dropdown-close`

- [ ] Collections wrapper: DropdownMenu
  - section: DaisyUI/Collections/Navigation
  - story file: present
  - local wrapper only (no daisyUI docs page)
  - variations: n/a

- [ ] link
  - docs: https://daisyui.com/components/link/
  - local wrapper: Link
  - section: DaisyUI/Components/Navigation
  - story file: present
  - axis count: 3
  - variations:
  - Component: `link`
  - Style: `link-hover`
  - Color: `link-neutral`, `link-primary`, `link-secondary`, `link-accent`, `link-success`, `link-info`, `link-warning`, `link-error`

- [ ] menu
  - docs: https://daisyui.com/components/menu/
  - local wrapper: Menu
  - section: DaisyUI/Components/Navigation
  - story file: present
  - axis count: 5
  - variations:
  - Component: `menu`
  - Part: `menu-title`, `menu-dropdown`, `menu-dropdown-toggle`
  - Modifier: `menu-disabled`, `menu-active`, `menu-focus`, `menu-dropdown-show`
  - Size: `menu-xs`, `menu-sm`, `menu-md`, `menu-lg`, `menu-xl`
  - Direction: `menu-vertical`, `menu-horizontal`

- [ ] Collections wrapper: MenuWithSubmenus
  - section: DaisyUI/Collections/Navigation
  - story file: present
  - local wrapper only (no daisyUI docs page)
  - variations: n/a

- [ ] navbar
  - docs: https://daisyui.com/components/navbar/
  - local wrapper: Navbar
  - section: DaisyUI/Components/Navigation
  - story file: present
  - axis count: 2
  - variations:
  - Component: `navbar`
  - Part: `navbar-start`, `navbar-center`, `navbar-end`

- [ ] Collections wrapper: NavMenu
  - section: DaisyUI/Collections/Navigation
  - story file: present
  - local wrapper only (no daisyUI docs page)
  - variations: n/a

- [ ] pagination
  - docs: https://daisyui.com/components/pagination/
  - local wrapper: Pagination
  - section: DaisyUI/Components/Navigation
  - story file: present
  - axis count: 3
  - variations:
  - Component: `join`
  - Part: `join-item`
  - Direction: `join-vertical`, `join-horizontal`

- [ ] Collections wrapper: ProfileDropdown
  - section: DaisyUI/Collections/Navigation
  - story file: present
  - local wrapper only (no daisyUI docs page)
  - variations: n/a

- [ ] Collections wrapper: SidebarMenu
  - section: DaisyUI/Collections/Navigation
  - story file: present
  - local wrapper only (no daisyUI docs page)
  - variations: n/a

- [ ] tab
  - docs: https://daisyui.com/components/tab/
  - local wrapper: Tabs
  - section: DaisyUI/Components/Navigation
  - story file: present
  - axis count: 5
  - variations:
  - Component: `tabs`
  - Part: `tab`, `tab-content`
  - Style: `tabs-box`, `tabs-border`, `tabs-lift`
  - Modifier: `tab-active`, `tab-disabled`
  - Placement: `tabs-top`, `tabs-bottom`

- [ ] Collections wrapper: TabsPanel
  - section: DaisyUI/Collections/Navigation
  - story file: present
  - local wrapper only (no daisyUI docs page)
  - variations: n/a

### Phase 4 - Data Display
- [ ] Collections wrapper: AccordionGroup
  - section: DaisyUI/Collections/Data display
  - story file: present
  - local wrapper only (no daisyUI docs page)
  - variations: n/a

- [ ] avatar
  - docs: https://daisyui.com/components/avatar/
  - local wrapper: Avatar
  - section: DaisyUI/Components/Data display
  - story file: present
  - axis count: 2
  - variations:
  - Component: `avatar`, `avatar-group`
  - Modifier: `avatar-online`, `avatar-offline`, `avatar-placeholder`

- [ ] Components wrapper: AvatarGroup
  - section: DaisyUI/Components/Data display
  - story file: present
  - local wrapper only (no daisyUI docs page)
  - variations: n/a

- [ ] badge
  - docs: https://daisyui.com/components/badge/
  - local wrapper: Badge
  - section: DaisyUI/Components/Data display
  - story file: present
  - axis count: 4
  - variations:
  - Component: `badge`
  - Style: `badge-outline`, `badge-dash`, `badge-soft`, `badge-ghost`
  - Color: `badge-neutral`, `badge-primary`, `badge-secondary`, `badge-accent`, `badge-info`, `badge-success`, `badge-warning`, `badge-error`
  - Size: `badge-xs`, `badge-sm`, `badge-md`, `badge-lg`, `badge-xl`

- [ ] Collections wrapper: BeforeAfterImage
  - section: DaisyUI/Collections/Data display
  - story file: present
  - local wrapper only (no daisyUI docs page)
  - variations: n/a

- [ ] chat
  - docs: https://daisyui.com/components/chat/
  - local wrapper: Chat
  - section: DaisyUI/Components/Data display
  - story file: present
  - axis count: 4
  - variations:
  - Component: `chat`
  - Part: `chat-image`, `chat-header`, `chat-footer`, `chat-bubble`
  - Placement: `chat-start`, `chat-end`
  - Color: `chat-bubble-neutral`, `chat-bubble-primary`, `chat-bubble-secondary`, `chat-bubble-accent`, `chat-bubble-info`, `chat-bubble-success`, `chat-bubble-warning`, `chat-bubble-error`

- [ ] Collections wrapper: ChatMessage
  - section: DaisyUI/Collections/Data display
  - story file: present
  - local wrapper only (no daisyUI docs page)
  - variations: n/a

- [ ] Collections wrapper: ChatThread
  - section: DaisyUI/Collections/Data display
  - story file: present
  - local wrapper only (no daisyUI docs page)
  - variations: n/a

- [ ] Collections wrapper: DataTable
  - section: DaisyUI/Collections/Data display
  - story file: present
  - local wrapper only (no daisyUI docs page)
  - variations: n/a

- [ ] Collections wrapper: DefinitionList
  - section: DaisyUI/Collections/Data display
  - story file: present
  - local wrapper only (no daisyUI docs page)
  - variations: n/a

- [ ] list
  - docs: https://daisyui.com/components/list/
  - local wrapper: List
  - section: DaisyUI/Components/Data display
  - story file: present
  - axis count: 2
  - variations:
  - Component: `list`, `list-row`
  - Modifier: `list-col-wrap`, `list-col-grow`

- [ ] Components wrapper: ListRow
  - section: DaisyUI/Components/Data display
  - story file: present
  - local wrapper only (no daisyUI docs page)
  - variations: n/a

- [ ] Collections wrapper: PresenceBadge
  - section: DaisyUI/Collections/Data display
  - story file: present
  - local wrapper only (no daisyUI docs page)
  - variations: n/a

- [ ] Collections wrapper: ProductCard
  - section: DaisyUI/Collections/Data display
  - story file: present
  - local wrapper only (no daisyUI docs page)
  - variations: n/a

- [ ] Collections wrapper: SettingsList
  - section: DaisyUI/Collections/Data display
  - story file: present
  - local wrapper only (no daisyUI docs page)
  - variations: n/a

- [ ] stat
  - docs: https://daisyui.com/components/stat/
  - local wrapper: Stat
  - section: DaisyUI/Components/Data display
  - story file: present
  - axis count: 3
  - variations:
  - Component: `stats`
  - Part: `stat`, `stat-title`, `stat-value`, `stat-desc`, `stat-figure`, `stat-actions`
  - Direction: `stats-horizontal`, `stats-vertical`

- [ ] Collections wrapper: StatsCard
  - section: DaisyUI/Collections/Data display
  - story file: present
  - local wrapper only (no daisyUI docs page)
  - variations: n/a

- [ ] Collections wrapper: StatsGrid
  - section: DaisyUI/Collections/Data display
  - story file: present
  - local wrapper only (no daisyUI docs page)
  - variations: n/a

- [ ] steps
  - docs: https://daisyui.com/components/steps/
  - local wrapper: Steps
  - section: DaisyUI/Components/Data display
  - story file: present
  - axis count: 4
  - variations:
  - Component: `steps`
  - Part: `step`, `step-icon`
  - Color: `step-neutral`, `step-primary`, `step-secondary`, `step-accent`, `step-info`, `step-success`, `step-warning`, `step-error`
  - Direction: `steps-vertical`, `steps-horizontal`

- [ ] table
  - docs: https://daisyui.com/components/table/
  - local wrapper: Table
  - section: DaisyUI/Components/Data display
  - story file: present
  - axis count: 3
  - variations:
  - Component: `table`
  - Modifier: `table-zebra`, `table-pin-rows`, `table-pin-cols`
  - Size: `table-xs`, `table-sm`, `table-md`, `table-lg`, `table-xl`

- [ ] timeline
  - docs: https://daisyui.com/components/timeline/
  - local wrapper: Timeline
  - section: DaisyUI/Components/Data display
  - story file: present
  - axis count: 4
  - variations:
  - Component: `timeline`
  - Part: `timeline-start`, `timeline-middle`, `timeline-end`
  - Modifier: `timeline-snap-icon`, `timeline-box`, `timeline-compact`
  - Direction: `timeline-vertical`, `timeline-horizontal`

### Phase 5 - Data Containers
- [ ] card
  - docs: https://daisyui.com/components/card/
  - local wrapper: Card
  - section: DaisyUI/Components/Data containers
  - story file: present
  - axis count: 5
  - variations:
  - Component: `card`
  - Part: `card-title`, `card-body`, `card-actions`
  - Style: `card-border`, `card-dash`
  - Modifier: `card-side`, `image-full`
  - Size: `card-xs`, `card-sm`, `card-md`, `card-lg`, `card-xl`

- [ ] carousel
  - docs: https://daisyui.com/components/carousel/
  - local wrapper: Carousel
  - section: DaisyUI/Components/Data containers
  - story file: present
  - axis count: 4
  - variations:
  - Component: `carousel`
  - Part: `carousel-item`
  - Modifier: `carousel-start`, `carousel-center`, `carousel-end`
  - Direction: `carousel-horizontal`, `carousel-vertical`

- [ ] footer
  - docs: https://daisyui.com/components/footer/
  - local wrapper: Footer
  - section: DaisyUI/Components/Data containers
  - story file: present
  - axis count: 4
  - variations:
  - Component: `footer`
  - Part: `footer-title`
  - Placement: `footer-center`
  - Direction: `footer-horizontal`, `footer-vertical`

- [ ] hero
  - docs: https://daisyui.com/components/hero/
  - local wrapper: Hero
  - section: DaisyUI/Components/Data containers
  - story file: present
  - axis count: 2
  - variations:
  - Component: `hero`
  - Part: `hero-content`, `hero-overlay`

- [ ] Collections wrapper: ImageCarousel
  - section: DaisyUI/Collections/Data containers
  - story file: present
  - local wrapper only (no daisyUI docs page)
  - variations: n/a

- [ ] join
  - docs: https://daisyui.com/components/join/
  - local wrapper: Join
  - section: DaisyUI/Components/Data containers
  - story file: present
  - axis count: 2
  - variations:
  - Component: `join`, `join-item`
  - Direction: `join-vertical`, `join-horizontal`

### Phase 6 - Feedback
- [ ] alert
  - docs: https://daisyui.com/components/alert/
  - local wrapper: Alert
  - section: DaisyUI/Components/Feedback
  - story file: present
  - axis count: 4
  - variations:
  - Component: `alert`
  - Style: `alert-outline`, `alert-dash`, `alert-soft`
  - Color: `alert-info`, `alert-success`, `alert-warning`, `alert-error`
  - Direction: `alert-vertical`, `alert-horizontal`

- [ ] Collections wrapper: EmptyState
  - section: DaisyUI/Collections/Feedback
  - story file: present
  - local wrapper only (no daisyUI docs page)
  - variations: n/a

- [ ] loading
  - docs: https://daisyui.com/components/loading/
  - local wrapper: Loading
  - section: DaisyUI/Components/Feedback
  - story file: present
  - axis count: 3
  - variations:
  - Component: `loading`
  - Style: `loading-spinner`, `loading-dots`, `loading-ring`, `loading-ball`, `loading-bars`, `loading-infinity`
  - Size: `loading-xs`, `loading-sm`, `loading-md`, `loading-lg`, `loading-xl`

- [ ] progress
  - docs: https://daisyui.com/components/progress/
  - local wrapper: Progress
  - section: DaisyUI/Components/Feedback
  - story file: present
  - axis count: 2
  - variations:
  - Component: `progress`
  - Color: `progress-neutral`, `progress-primary`, `progress-secondary`, `progress-accent`, `progress-info`, `progress-success`, `progress-warning`, `progress-error`

- [ ] radial-progress
  - docs: https://daisyui.com/components/radial-progress/
  - local wrapper: RadialProgress
  - section: DaisyUI/Components/Feedback
  - story file: present
  - axis count: 1
  - variations:
  - Component: `radial-progress`

- [ ] skeleton
  - docs: https://daisyui.com/components/skeleton/
  - local wrapper: Skeleton
  - section: DaisyUI/Components/Feedback
  - story file: present
  - axis count: 2
  - variations:
  - Component: `skeleton`
  - Modifier: `skeleton-text`

- [ ] status
  - docs: https://daisyui.com/components/status/
  - local wrapper: Status
  - section: DaisyUI/Components/Feedback
  - story file: present
  - axis count: 3
  - variations:
  - Component: `status`
  - Color: `status-neutral`, `status-primary`, `status-secondary`, `status-accent`, `status-info`, `status-success`, `status-warning`, `status-error`
  - Size: `status-xs`, `status-sm`, `status-md`, `status-lg`, `status-xl`

- [ ] toast
  - docs: https://daisyui.com/components/toast/
  - local wrapper: Toast
  - section: DaisyUI/Components/Feedback
  - story file: present
  - axis count: 2
  - variations:
  - Component: `toast`
  - Placement: `toast-start`, `toast-center`, `toast-end`, `toast-top`, `toast-middle`, `toast-bottom`

- [ ] Collections wrapper: Toaster
  - section: DaisyUI/Collections/Feedback
  - story file: present
  - local wrapper only (no daisyUI docs page)
  - variations: n/a

### Phase 7 - Overlays
- [ ] Collections wrapper: ConfirmDialog
  - section: DaisyUI/Collections/Overlays
  - story file: present
  - local wrapper only (no daisyUI docs page)
  - variations: n/a

- [ ] drawer
  - docs: https://daisyui.com/components/drawer/
  - local wrapper: Drawer
  - section: DaisyUI/Components/Overlays
  - story file: present
  - axis count: 4
  - variations:
  - Component: `drawer`
  - Part: `drawer-toggle`, `drawer-content`, `drawer-side`, `drawer-overlay`
  - Placement: `drawer-end`
  - Modifier: `drawer-open`

- [ ] modal
  - docs: https://daisyui.com/components/modal/
  - local wrapper: Modal
  - section: DaisyUI/Components/Overlays
  - story file: present
  - axis count: 4
  - variations:
  - Component: `modal`
  - Part: `modal-box`, `modal-action`, `modal-backdrop`, `modal-toggle`
  - Modifier: `modal-open`
  - Placement: `modal-top`, `modal-middle`, `modal-bottom`, `modal-start`, `modal-end`

### Phase 8 - Mockups
- [ ] mockup-browser
  - docs: https://daisyui.com/components/mockup-browser/
  - local wrapper: MockupBrowser
  - section: DaisyUI/Components/Mockups
  - story file: present
  - axis count: 2
  - variations:
  - Component: `mockup-browser`
  - Part: `mockup-browser-toolbar`

- [ ] mockup-code
  - docs: https://daisyui.com/components/mockup-code/
  - local wrapper: MockupCode
  - section: DaisyUI/Components/Mockups
  - story file: present
  - axis count: 1
  - variations:
  - Component: `mockup-code`

- [ ] mockup-phone
  - docs: https://daisyui.com/components/mockup-phone/
  - local wrapper: MockupPhone
  - section: DaisyUI/Components/Mockups
  - story file: present
  - axis count: 2
  - variations:
  - Component: `mockup-phone`
  - Part: `mockup-phone-camera`, `mockup-phone-display`

- [ ] mockup-window
  - docs: https://daisyui.com/components/mockup-window/
  - local wrapper: MockupWindow
  - section: DaisyUI/Components/Mockups
  - story file: present
  - axis count: 1
  - variations:
  - Component: `mockup-window`

### Phase 9 - Layout
- [ ] accordion
  - docs: https://daisyui.com/components/accordion/
  - local wrapper: Accordion
  - section: DaisyUI/Components/Layout
  - story file: present
  - axis count: 3
  - variations:
  - Component: `collapse`
  - Part: `collapse-title`, `collapse-content`
  - Modifier: `collapse-arrow`, `collapse-plus`, `collapse-open`, `collapse-close`

- [ ] collapse
  - docs: https://daisyui.com/components/collapse/
  - local wrapper: Collapse
  - section: DaisyUI/Components/Layout
  - story file: present
  - axis count: 3
  - variations:
  - Component: `collapse`
  - Part: `collapse-title`, `collapse-content`
  - Modifier: `collapse-arrow`, `collapse-plus`, `collapse-open`, `collapse-close`

- [ ] divider
  - docs: https://daisyui.com/components/divider/
  - local wrapper: Divider
  - section: DaisyUI/Components/Layout
  - story file: present
  - axis count: 4
  - variations:
  - Component: `divider`
  - Color: `divider-neutral`, `divider-primary`, `divider-secondary`, `divider-accent`, `divider-success`, `divider-warning`, `divider-info`, `divider-error`
  - Direction: `divider-vertical`, `divider-horizontal`
  - Placement: `divider-start`, `divider-end`

- [ ] stack
  - docs: https://daisyui.com/components/stack/
  - local wrapper: Stack
  - section: DaisyUI/Components/Layout
  - story file: present
  - axis count: 2
  - variations:
  - Component: `stack`
  - Modifier: `stack-top`, `stack-bottom`, `stack-start`, `stack-end`

### Phase 10 - Shell
- [ ] Collections wrapper: AppShell
  - section: DaisyUI/Collections/Shell
  - story file: present
  - local wrapper only (no daisyUI docs page)
  - variations: n/a

- [ ] Collections wrapper: PageHeader
  - section: DaisyUI/Collections/Shell
  - story file: present
  - local wrapper only (no daisyUI docs page)
  - variations: n/a

- [ ] Collections wrapper: SidebarLayout
  - section: DaisyUI/Collections/Shell
  - story file: present
  - local wrapper only (no daisyUI docs page)
  - variations: n/a

- [ ] Collections wrapper: Toolbar
  - section: DaisyUI/Collections/Shell
  - story file: present
  - local wrapper only (no daisyUI docs page)
  - variations: n/a

### Phase 11 - Utility
- [ ] calendar
  - docs: https://daisyui.com/components/calendar/
  - local wrapper: Calendar
  - section: DaisyUI/Components/Utility
  - story file: present
  - axis count: 0
  - variations:
    - none

- [ ] countdown
  - docs: https://daisyui.com/components/countdown/
  - local wrapper: Countdown
  - section: DaisyUI/Components/Utility
  - story file: present
  - axis count: 1
  - variations:
  - Component: `countdown`

- [ ] diff
  - docs: https://daisyui.com/components/diff/
  - local wrapper: Diff
  - section: DaisyUI/Components/Utility
  - story file: present
  - axis count: 2
  - variations:
  - Component: `diff`
  - Part: `diff-item-1`, `diff-item-2`, `diff-resizer`

- [ ] filter
  - docs: https://daisyui.com/components/filter/
  - local wrapper: Filter
  - section: DaisyUI/Components/Utility
  - story file: present
  - axis count: 2
  - variations:
  - Component: `filter`
  - Part: `filter-reset`

- [ ] Collections wrapper: HelpTooltip
  - section: DaisyUI/Collections/Utility
  - story file: present
  - local wrapper only (no daisyUI docs page)
  - variations: n/a

- [ ] indicator
  - docs: https://daisyui.com/components/indicator/
  - local wrapper: Indicator
  - section: DaisyUI/Components/Utility
  - story file: present
  - axis count: 3
  - variations:
  - Component: `indicator`
  - Part: `indicator-item`
  - Placement: `indicator-start`, `indicator-center`, `indicator-end`, `indicator-top`, `indicator-middle`, `indicator-bottom`

- [ ] kbd
  - docs: https://daisyui.com/components/kbd/
  - local wrapper: Kbd
  - section: DaisyUI/Components/Utility
  - story file: present
  - axis count: 2
  - variations:
  - Component: `kbd`
  - Size: `kbd-xs`, `kbd-sm`, `kbd-md`, `kbd-lg`, `kbd-xl`

- [ ] mask
  - docs: https://daisyui.com/components/mask/
  - local wrapper: Mask
  - section: DaisyUI/Components/Utility
  - story file: present
  - axis count: 3
  - variations:
  - Component: `mask`
  - Style: `mask-squircle`, `mask-heart`, `mask-hexagon`, `mask-hexagon-2`, `mask-decagon`, `mask-pentagon`, `mask-diamond`, `mask-square`, `mask-circle`, `mask-star`, `mask-star-2`, `mask-triangle`, `mask-triangle-2`, `mask-triangle-3`, `mask-triangle-4`
  - Modifier: `mask-half-1`, `mask-half-2`

- [ ] text-rotate
  - docs: https://daisyui.com/components/text-rotate/
  - local wrapper: TextRotate
  - section: DaisyUI/Components/Utility
  - story file: present
  - axis count: 1
  - variations:
  - Component: `text-rotate`

- [ ] theme-controller
  - docs: https://daisyui.com/components/theme-controller/
  - local wrapper: ThemeController
  - section: DaisyUI/Components/Utility
  - story file: present
  - axis count: 1
  - variations:
  - Component: `theme-controller`

- [ ] Components wrapper: Tooltip
  - section: DaisyUI/Components/Utility
  - story file: present
  - local wrapper only (no daisyUI docs page)
  - variations: n/a

### Phase 12 - Effects
- [ ] hover-3d
  - docs: https://daisyui.com/components/hover-3d/
  - local wrapper: Hover3D
  - section: DaisyUI/Components/Effects
  - story file: present
  - axis count: 1
  - variations:
  - Component: `hover-3d`

- [ ] hover-gallery
  - docs: https://daisyui.com/components/hover-gallery/
  - local wrapper: HoverGallery
  - section: DaisyUI/Components/Effects
  - story file: present
  - axis count: 1
  - variations:
  - Component: `hover-gallery`

## Storybook-only demos
- `src/App.svelte` is dedicated to launching Storybook and no longer renders inline preview grids.

