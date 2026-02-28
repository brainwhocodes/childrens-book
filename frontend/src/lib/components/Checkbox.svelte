<script lang="ts">
  import { cn } from '../utils/cn';

  type Color = 'neutral' | 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'info' | 'error';

  type Props = {
    class?: string;
    checked?: boolean;
    color?: Color;
    [key: string]: any;
  };

  let {
    class: className = '',
    checked = $bindable(false),
    color,
    ...rest
  } = $props<Props>();
</script>

<input
  type="checkbox"
  class={cn('checkbox', color && `checkbox-${color}`, className)}
  bind:checked
  {...rest}
/>
