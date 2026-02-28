<script lang="ts">
  import { cn } from '../utils/cn';

  type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

  type Props = {
    class?: string;
    size?: Size;
    ghost?: boolean;
    bordered?: boolean;
    [key: string]: any;
  };

  let {
    class: className = '',
    size = 'md',
    bordered = true,
    ghost = false,
    ...rest
  } = $props<Props>();
</script>

<select class={cn('select', bordered && 'select-bordered', ghost && 'select-ghost', size !== 'md' && `select-${size}`, className)} {...rest}>
  {@render rest.children?.()}
</select>
