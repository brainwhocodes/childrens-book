<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Variant = 'arrow' | 'plus' | 'open' | 'close';

  type Props = {
    class?: string;
    variant?: 'arrow' | 'plus' | 'open' | 'close';
    asButton?: boolean;
    children?: Snippet;
    [key: string]: any;
  };

  let {
    class: className = '',
    variant,
    asButton = false,
    children,
    ...rest
  } = $props<Props>();

  const variantClass = $derived(
    () =>
      variant === 'arrow' ? 'collapse-arrow'
      : variant === 'plus' ? 'collapse-plus'
      : variant === 'open' ? 'collapse-open'
      : variant === 'close' ? 'collapse-close'
      : ''
  );
</script>

<div class={cn('collapse', variantClass, asButton && 'collapse-plus', className)} {...rest}>
  <input type="checkbox" />
  <div class="collapse-title"></div>
  <div class="collapse-content">{@render children?.()}</div>
</div>
