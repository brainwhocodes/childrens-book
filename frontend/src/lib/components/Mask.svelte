<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Shape =
    | 'squircle'
    | 'heart'
    | 'hexagon'
    | 'hexagon-2'
    | 'decagon'
    | 'pentagon'
    | 'diamond'
    | 'square'
    | 'circle'
    | 'star'
    | 'star-2'
    | 'triangle'
    | 'triangle-2'
    | 'triangle-3'
    | 'triangle-4';
  type Half = 'half-1' | 'half-2';

  type Props = {
    shape: Shape;
    half?: Half;
    class?: string;
    children?: Snippet;
    [key: string]: any;
  };

  let {
    shape,
    half,
    class: className = '',
    children,
    ...rest
  } = $props<Props>();
</script>

<div
  class={cn('mask', `mask-${shape}`, half && `mask-${half}`, className)}
  {...rest}
>
  {@render children?.()}
</div>
