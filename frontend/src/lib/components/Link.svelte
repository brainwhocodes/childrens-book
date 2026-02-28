<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Variant = 'neutral' | 'primary' | 'secondary' | 'accent' | 'success' | 'info' | 'warning' | 'error';

  type Props = {
    href?: string;
    variant?: Variant;
    hover?: boolean;
    class?: string;
    children?: Snippet;
    [key: string]: any;
  };

  let {
    href,
    variant,
    hover = false,
    class: className = '',
    children,
    ...rest
  } = $props<Props>();
</script>

<a
  class={cn('link', variant && `link-${variant}`, hover && 'link-hover', className)}
  {href}
  {...rest}
>
  {@render children?.()}
</a>
