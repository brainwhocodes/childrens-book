<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Placement = 'start' | 'center' | 'end' | 'top' | 'middle' | 'bottom';
  type Direction = 'vertical' | 'horizontal';

  type Props = {
    class?: string;
    placement?: Placement;
    direction?: Direction;
    active?: boolean;
    items?: any[];
    children?: Snippet;
    [key: string]: any;
  };

  let {
    class: className = '',
    placement,
    direction = 'horizontal',
    children,
    ...rest
  } = $props<Props>();

  const placementClass = $derived(() => (placement ? `menu-${placement}` : ''));
</script>

<ul class={cn('menu', direction === 'vertical' ? 'menu-vertical' : 'menu-horizontal', placementClass, className)} {...rest}>
  {@render children?.()}
</ul>
