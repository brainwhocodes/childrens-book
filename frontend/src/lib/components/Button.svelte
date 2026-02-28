<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Variant =
    | 'neutral'
    | 'primary'
    | 'secondary'
    | 'accent'
    | 'info'
    | 'success'
    | 'warning'
    | 'error';
  type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  type Shape = 'default' | 'square' | 'circle';

  type Props = {
    variant?: Variant;
    size?: Size;
    outline?: boolean;
    dash?: boolean;
    soft?: boolean;
    ghost?: boolean;
    link?: boolean;
    wide?: boolean;
    block?: boolean;
    shape?: Shape;
    loading?: boolean;
    class?: string;
    children?: Snippet;
    [key: string]: any;
  };

  let {
    variant,
    size = 'md',
    outline = false,
    dash = false,
    soft = false,
    ghost = false,
    link = false,
    wide = false,
    block = false,
    shape = 'default',
    loading = false,
    class: className = '',
    children,
    ...rest
  } = $props<Props>();
</script>

<button
  class={cn(
    'btn',
    variant && `btn-${variant}`,
    size !== 'md' && `btn-${size}`,
    outline && 'btn-outline',
    dash && 'btn-dash',
    soft && 'btn-soft',
    ghost && 'btn-ghost',
    link && 'btn-link',
    wide && 'btn-wide',
    block && 'btn-block',
    shape === 'square' && 'btn-square',
    shape === 'circle' && 'btn-circle',
    loading && 'loading',
    className
  )}
  {...rest}
  disabled={rest.disabled || loading}
>
  {@render children?.()}
</button>
