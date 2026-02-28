<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Props = {
    class?: string;
    duration?: number;
    childCount?: number;
    clampLines?: number;
    children?: Snippet;
    [key: string]: any;
  };

  let {
    class: className = '',
    duration,
    childCount = 2,
    clampLines = 2,
    children,
    ...rest
  } = $props<Props>();

  const styleValue = $derived(() => (duration ? `--duration: ${duration}ms; --lines:${clampLines};` : `--lines:${clampLines};`));
</script>

<div
  class={cn('text-rotate', className)}
  style={styleValue}
  data-lines={clampLines}
  data-count={childCount}
  {...rest}
>
  {@render children?.()}
</div>
