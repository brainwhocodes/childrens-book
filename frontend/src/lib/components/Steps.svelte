<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Direction = 'vertical' | 'horizontal';
  type Color = 'neutral' | 'primary' | 'secondary' | 'accent' | 'info' | 'success' | 'warning' | 'error';

  type Props = {
    class?: string;
    direction?: Direction;
    color?: Color;
    active?: boolean;
    children?: Snippet;
    [key: string]: any;
  };

  let {
    class: className = '',
    direction = 'horizontal',
    color,
    active = false,
    children,
    ...rest
  } = $props<Props>();

  const colorClass = $derived(() => (color ? `steps-${color}` : ''));
</script>

<ul class={cn('steps', direction === 'vertical' ? 'steps-vertical' : 'steps-horizontal', colorClass, active && 'steps-active', className)} {...rest}>
  {@render children?.()}
</ul>
