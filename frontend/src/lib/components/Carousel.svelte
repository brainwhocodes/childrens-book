<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Direction = 'horizontal' | 'vertical';
  type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

  type Props = {
    class?: string;
    direction?: Direction;
    size?: Size;
    children?: Snippet;
    [key: string]: any;
  };

  let { class: className = '', direction = 'horizontal', size = 'md', children, ...rest } = $props<Props>();
</script>

<div class={cn('carousel', direction === 'vertical' ? 'carousel-vertical' : 'carousel-horizontal', size !== 'md' && `carousel-${size}`, className)} {...rest}>
  {@render children?.()}
</div>
