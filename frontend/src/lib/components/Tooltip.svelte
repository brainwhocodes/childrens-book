<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Placement = 'top' | 'bottom' | 'left' | 'right';
  type Color = 'neutral' | 'primary' | 'secondary' | 'accent' | 'info' | 'success' | 'warning' | 'error';

  type Props = {
    class?: string;
    open?: boolean;
    placement?: Placement;
    color?: Color;
    useSlot?: boolean;
    children?: Snippet;
    content?: Snippet;
    [key: string]: any;
  };

  let {
    class: className = '',
    open = false,
    placement,
    color,
    children,
    content,
    ...rest
  } = $props<Props>();

  const stateClass = $derived(() => (open ? 'tooltip-open' : ''));
</script>

<div
  class={cn('tooltip', stateClass, placement && `tooltip-${placement}`, color && `tooltip-${color}`, className)}
  {...rest}
>
  {@render children?.()}
  <span class="tooltip-content">{@render content?.()}</span>
</div>
