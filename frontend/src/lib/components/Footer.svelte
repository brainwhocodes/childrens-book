<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Props = {
    class?: string;
    styleType?: 'vertical' | 'horizontal';
    className?: string;
    children?: Snippet;
    [key: string]: any;
  };

  let { class: className = '', styleType = 'horizontal', children, ...rest } = $props<Props>();
  const footClass = $derived(() => (styleType === 'vertical' ? 'footer-center' : ''));
</script>

<footer class={cn('footer', styleType === 'vertical' ? 'footer-vertical' : 'footer-horizontal', footClass, className)} {...rest}>
  {@render children?.()}
</footer>
