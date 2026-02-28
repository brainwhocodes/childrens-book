# Design System and Product Philosophy

## Product Philosophy
- Build educational experiences that feel warm, clear, and dependable.
- Prefer readability over cleverness: component behavior should be predictable and easy to scan.
- Keep defaults simple, with explicit overrides when the design needs a specific exception.
- Use the shared story layer to document behavior, states, and accessibility at a glance.
- Preserve a consistent “Calm UI” posture: generous spacing, restrained motion, and high contrast.

## Visual System
- **Foundation:** Tailwind CSS v4 + daisyUI (currently using the default light theme).
- **Typography:** Use the app default type scale from Tailwind utilities and class-based sizing utilities.
- **Color:** Use daisyUI semantic color classes (`neutral`, `primary`, `secondary`, `accent`, `info`, `success`, `warning`, `error`) and avoid one-off hex values.
- **Spacing:** Use Tailwind spacing scale consistently (`px-4`, `py-2`, `gap-2`, etc.) for padding, margins, and inter-item rhythm.
- **Shape language:** Prefer simple rounded corners and utility-driven components rather than custom borders/shapes.
- **Depth:** Use subtle borders, soft shadows, and minimal elevation to show hierarchy.

## Component Principles
- Each component has one ownership file pair (`Component.svelte` + `stories/Component.stories.ts`).
- Component docs are the source of truth for usage examples and variants.
- Component behavior should be deterministic from props and avoid hidden internal state unless strictly local UI state requires it.
- Variants should be implemented with reusable modifiers and utility classes where possible.
- Keep stories grouped by purpose and accessibility states (default, stateful, edge cases).

## Story Structure
- **Location convention:** `src/lib/components/stories/` and `src/lib/collections/stories/` hold all Storybook stories.
- Shared helpers remain in `src/lib/stories/` (e.g., `StoryRenderer`, fixtures, utility utilities).
- Story IDs and titles should keep folder context so Storybook navigation remains consistent.

## Interaction and Accessibility
- Focus order and keyboard behavior is part of component API.
- Every actionable component must have a visible, consistent focus state.
- Maintain clear labels and descriptive copy for all controls.
- Prefer semantic markup and native form controls before custom alternatives.
- Color and contrast must remain readable in the light theme baseline and in custom themes as they are adopted.

## Delivery Rules
- Favor small, composable components and composition-based examples.
- Keep API names stable and documented through stories before expanding public props.
- Update docs when behavior changes before adjusting implementation details.
- Keep generated assets and static story outputs out of source-of-truth component folders.
