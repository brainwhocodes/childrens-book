<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Variant = 'arrow' | 'plus' | 'open' | 'close';

  type Props = {
    class?: string;
    variant?: Variant;
    open?: boolean;
    titleClass?: string;
    contentClass?: string;
    title?: Snippet;
    children?: Snippet;
    [key: string]: any;
  };

  let {
    class: className = '',
    variant,
    open = false,
    titleClass = '',
    contentClass = '',
    title,
    children,
    ...rest
  } = $props<Props>();

  const state = $derived(
    () =>
      variant === 'arrow' ? 'collapse-arrow'
      : variant === 'plus' ? 'collapse-plus'
      : variant === 'open' ? 'collapse-open'
      : variant === 'close' ? 'collapse-close'
      : ''
  );
</script>

<div class={cn('collapse', state, className)} {...rest}>
  <input type="checkbox" checked={open} />
  <div class={cn('collapse-title', titleClass)}>{@render title?.()}</div>
  <div class={cn('collapse-content', contentClass)}>{@render children?.()}</div>
</div>
