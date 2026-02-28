<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Props = {
    class?: string;
    titleClass?: string;
    contentClass?: string;
    overlay?: boolean;
    title?: Snippet;
    children?: Snippet;
    [key: string]: any;
  };

  let {
    class: className = '',
    titleClass = '',
    contentClass = '',
    overlay = false,
    title,
    children,
    ...rest
  } = $props<Props>();
</script>

<div class={cn('hero', overlay && 'hero-overlay', className)} {...rest}>
  <div class={cn('hero-content', contentClass)}>{@render children?.()}</div>
  <div class={cn(titleClass)}>{@render title?.()}</div>
</div>
