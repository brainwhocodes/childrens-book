<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Props = {
    class?: string;
    rotate?: boolean;
    flip?: boolean;
    children?: Snippet;
    [key: string]: any;
  };

  let {
    class: className = '',
    rotate = true,
    flip = false,
    children,
    ...rest
  } = $props<Props>();
</script>

<div class={cn('hover-3d', rotate ? 'hover-3d-rotate' : '', flip ? 'hover-3d-flip' : '', className)} {...rest}>
  {@render children?.()}
</div>
