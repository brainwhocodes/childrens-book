<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Variant = 'neutral' | 'primary' | 'secondary' | 'accent' | 'info' | 'success' | 'warning' | 'error';
  type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

  type Props = {
    variant?: Variant;
    size?: Size;
    outline?: boolean;
    dash?: boolean;
    soft?: boolean;
    ghost?: boolean;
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
    class: className = '',
    children,
    ...rest
  } = $props<Props>();
</script>

<div
  class={cn(
    'badge',
    variant && `badge-${variant}`,
    size !== 'md' && `badge-${size}`,
    outline && 'badge-outline',
    dash && 'badge-dash',
    soft && 'badge-soft',
    ghost && 'badge-ghost',
    className
  )}
  {...rest}
>
  {@render children?.()}
</div>
