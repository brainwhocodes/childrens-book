<script lang="ts">
  import { cn } from '../utils/cn';

  type Variant = 'neutral' | 'primary' | 'secondary' | 'accent' | 'info' | 'success' | 'warning' | 'error';
  type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

  type Props = {
    variant?: Variant;
    size?: Size;
    class?: string;
    [key: string]: any;
  };

  let {
    variant,
    size = 'md',
    class: className = '',
    ...rest
  } = $props<Props>();
</script>

<span
  class={cn('status', variant && `status-${variant}`, size !== 'md' && `status-${size}`, className)}
  {...rest}
></span>
