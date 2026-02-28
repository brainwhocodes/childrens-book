<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

  type Props = {
    size?: Size;
    class?: string;
    children?: Snippet;
    [key: string]: any;
  };

  let {
    size = 'md',
    class: className = '',
    children,
    ...rest
  } = $props<Props>();
</script>

<kbd class={cn('kbd', size !== 'md' && `kbd-${size}`, className)} {...rest}>
  {@render children?.()}
</kbd>
