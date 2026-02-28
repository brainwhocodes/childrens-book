<script lang="ts">
  import { cn } from '../utils/cn';

  type Color = 'neutral' | 'primary' | 'secondary' | 'accent' | 'info' | 'success' | 'warning' | 'error';

  type Props = {
    class?: string;
    value?: string;
    max?: number;
    color?: Color;
    [key: string]: any;
  };

  let {
    class: className = '',
    value = 0,
    max = 100,
    color,
    ...rest
  } = $props<Props>();
</script>

<progress class={cn('progress', color && `progress-${color}`, className)} value={value} max={max} {...rest}></progress>
