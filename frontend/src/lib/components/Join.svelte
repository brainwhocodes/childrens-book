<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Direction = 'horizontal' | 'vertical';

  type Props = {
    direction?: Direction;
    class?: string;
    children?: Snippet;
    [key: string]: any;
  };

  let {
    direction = 'horizontal',
    class: className = '',
    children,
    ...rest
  } = $props<Props>();
</script>

<div class={cn('join', direction === 'vertical' && 'join-vertical', direction === 'horizontal' && 'join-horizontal', className)} {...rest}>
  {@render children?.()}
</div>
