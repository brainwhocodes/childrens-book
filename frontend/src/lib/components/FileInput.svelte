<script lang="ts">
  import { cn } from '../utils/cn';

  type Color = 'neutral' | 'primary' | 'secondary' | 'accent' | 'info' | 'success' | 'warning' | 'error';

  type Props = {
    class?: string;
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    color?: Color;
    [key: string]: any;
  };

  let {
    class: className = '',
    size = 'md',
    color,
    ...rest
  } = $props<Props>();
</script>

<input
  type="file"
  class={cn('file-input', color && `file-input-${color}`, size !== 'md' && `file-input-${size}`, className)}
  {...rest}
/>
