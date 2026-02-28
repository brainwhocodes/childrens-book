<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Props = {
    class?: string;
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    active?: boolean;
    variant?: 'square' | 'round';
    children?: Snippet;
    [key: string]: any;
  };

  let { class: className = '', size, active = false, variant = 'round', children, ...rest } = $props<Props>();
  const sizeClass = $derived(() => (size && size !== 'md' ? `dock-${size}` : ''));
  const varClass = $derived(() => (active ? 'dock-active' : ''));
</script>

<ul class={cn('dock', sizeClass, varClass, className)} {...rest}>
  {@render children?.()}
</ul>
