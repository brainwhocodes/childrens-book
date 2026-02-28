<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Props = {
    class?: string;
    direction?: 'horizontal' | 'vertical';
    position?: 'start' | 'center' | 'end';
    top?: boolean;
    middle?: boolean;
    bottom?: boolean;
    children?: Snippet;
    [key: string]: any;
  };

  let {
    class: className = '',
    direction = 'vertical',
    position = 'start',
    top = false,
    middle = false,
    bottom = false,
    children,
    ...rest
  } = $props<Props>();

  const dirClass = $derived(() => (direction === 'horizontal' ? 'timeline-horizontal' : 'timeline-vertical'));
  const posClass = $derived(() => (position ? `timeline-${position}` : ''));
</script>

<ul class={cn('timeline', dirClass, posClass, top && 'timeline-start', middle && 'timeline-middle', bottom && 'timeline-end', className)} {...rest}>
  {@render children?.()}
</ul>
