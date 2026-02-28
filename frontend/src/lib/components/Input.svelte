<script lang="ts">
  import { cn } from '../utils/cn';

  type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

  type Props = {
    class?: string;
    value?: string;
    size?: Size;
    bordered?: boolean;
    ghost?: boolean;
    placeholder?: string;
    type?: 'text' | 'email' | 'number' | 'password' | 'search' | 'url' | 'tel' | 'date';
    [key: string]: any;
  };

  let {
    class: className = '',
    value = $bindable(''),
    size = 'md',
    bordered = true,
    ghost = false,
    type = 'text',
    ...rest
  } = $props<Props>();
</script>

<input
  class={cn('input', bordered && 'input-bordered', ghost && 'input-ghost', size !== 'md' && `input-${size}`, className)}
  {type}
  bind:value
  {...rest}
/>
