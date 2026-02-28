<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Direction = 'horizontal' | 'vertical';
  type Color = 'neutral' | 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'info' | 'error';

  type Props = {
    class?: string;
    color?: Color;
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    direction?: Direction;
    pinRows?: boolean;
    pinCols?: boolean;
    bordered?: boolean;
    children?: Snippet;
    [key: string]: any;
  };

  let {
    class: className = '',
    color,
    size = 'md',
    direction = 'vertical',
    pinRows = false,
    pinCols = false,
    bordered = false,
    children,
    ...rest
  } = $props<Props>();

  const tableClass = $derived(
    () =>
      cn(
        'table',
        color ? `table-${color}` : '',
        size !== 'md' ? `table-${size}` : '',
        direction === 'horizontal' ? 'table-compact' : '',
        pinRows ? 'table-pin-rows' : '',
        pinCols ? 'table-pin-cols' : '',
        bordered ? 'table-zebra' : ''
      )
  );
</script>

<div class={cn('overflow-x-auto', className)}>
  <table class={tableClass} {...rest}>
    {@render children?.()}
  </table>
</div>
