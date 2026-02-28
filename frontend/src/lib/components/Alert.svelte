<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Color = 'info' | 'success' | 'warning' | 'error';
  type Style = 'vertical' | 'horizontal';
  type Variant = 'outline' | 'dash' | 'soft';

  type Props = {
    class?: string;
    color?: Color;
    style?: Variant;
    direction?: Style;
    children?: Snippet;
    [key: string]: any;
  };

  let { class: className = '', color, style, direction = 'horizontal', children, ...rest } = $props<Props>();
  const colorClass = $derived(() => (color ? `alert-${color}` : ''));
  const styleClass = $derived(() => (style ? `alert-${style}` : ''));
</script>

<div class={cn('alert', colorClass, styleClass, direction === 'vertical' ? 'alert-vertical' : 'alert-horizontal', className)} {...rest}>
  {@render children?.()}
</div>
