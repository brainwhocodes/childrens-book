<script lang="ts">
  import { cn } from '../utils/cn';

  type Color = 'neutral' | 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'info' | 'error';
  type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

  type Props = {
    class?: string;
    value?: number;
    min?: number;
    max?: number;
    color?: Color;
    size?: Size;
    [key: string]: any;
  };

  let {
    class: className = '',
    value = $bindable(0),
    min = 0,
    max = 100,
    color,
    size = 'md',
    ...rest
  } = $props<Props>();
</script>

<input
  type="range"
  class={cn('range', color && `range-${color}`, size !== 'md' && `range-${size}`, className)}
  bind:value
  min={min}
  max={max}
  {...rest}
/>
