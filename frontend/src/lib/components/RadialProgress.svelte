<script lang="ts">
  import { cn } from '../utils/cn';

  type Color = 'neutral' | 'primary' | 'secondary' | 'accent' | 'info' | 'success' | 'warning' | 'error';

  type Props = {
    class?: string;
    value?: number;
    size?: string;
    thickness?: string;
    color?: Color;
    [key: string]: any;
  };

  let {
    class: className = '',
    value = 0,
    size = '3rem',
    thickness = '0.45rem',
    color,
    ...rest
  } = $props<Props>();

  const styleValue = $derived(() => `--value: ${value}; --size: ${size}; --thickness: ${thickness}`);
</script>

<div
  role="progressbar"
  aria-valuenow={value}
  aria-valuemin="0"
  aria-valuemax="100"
  class={cn('radial-progress', color && `radial-progress-${color}`, className)}
  style={styleValue}
  {...rest}
>
  {value}%
</div>
