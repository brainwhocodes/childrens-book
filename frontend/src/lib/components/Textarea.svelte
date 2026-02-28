<script lang="ts">
  import { cn } from '../utils/cn';

  type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

  type Props = {
    class?: string;
    value?: string;
    size?: Size;
    bordered?: boolean;
    ghost?: boolean;
    [key: string]: any;
  };

  let {
    class: className = '',
    value = $bindable(''),
    size = 'md',
    bordered = true,
    ghost = false,
    ...rest
  } = $props<Props>();
</script>

<textarea
  class={cn('textarea', bordered && 'textarea-bordered', ghost && 'textarea-ghost', size !== 'md' && `textarea-${size}`, className)}
  bind:value
  {...rest}
></textarea>
