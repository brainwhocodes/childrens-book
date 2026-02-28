<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Direction = 'vertical' | 'horizontal';

  type Props = {
    class?: string;
    direction?: Direction;
    children?: Snippet;
    [key: string]: any;
  };

  let { class: className = '', direction = 'horizontal', children, ...rest } = $props<Props>();
</script>

<div class={cn('join', direction === 'vertical' ? 'join-vertical' : 'join-horizontal', className)} {...rest}>
  {@render children?.()}
</div>
