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
  type="radio"
  class={cn('radio', color && `radio-${color}`, className)}
  checked={checked}
  onchange={(event) => {
    checked = (event.currentTarget as HTMLInputElement).checked;
  }}
  {...rest}
/>
