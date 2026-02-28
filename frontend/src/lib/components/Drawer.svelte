<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Direction = 'horizontal' | 'vertical';
  type Variant = 'hover' | 'active';

  type Props = {
    class?: string;
    direction?: Direction;
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    variant?: Variant;
    children?: Snippet;
    [key: string]: any;
  };

  let { class: className = '', direction = 'horizontal', size = 'md', variant, children, ...rest } = $props<Props>();
</script>

<div class={cn('drawer', direction === 'vertical' ? 'drawer-vertical' : 'drawer-horizontal', size !== 'md' && `drawer-${size}`, variant === 'hover' && 'drawer-hover', className)} {...rest}>
  {@render children?.()}
</div>
