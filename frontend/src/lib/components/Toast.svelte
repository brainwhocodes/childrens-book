<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Placement =
    | 'start'
    | 'end'
    | 'top'
    | 'middle'
    | 'bottom'
    | 'center';
  type Color = 'neutral' | 'primary' | 'secondary' | 'accent' | 'info' | 'success' | 'warning' | 'error';

  type Props = {
    class?: string;
    placement?: Placement;
    color?: Color;
    open?: boolean;
    children?: Snippet;
    [key: string]: any;
  };

  let {
    class: className = '',
    placement,
    color,
    open = false,
    children,
    ...rest
  } = $props<Props>();

  const toastClass = $derived(
    () =>
      cn(
        'toast',
        placement && `toast-${placement}`,
        color && `toast-${color}`,
        open ? 'toast-open' : '',
        className
      )
  );
</script>

<div class={toastClass} {...rest}>
  {@render children?.()}
</div>
