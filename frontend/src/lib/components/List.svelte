<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Wrap = 'wrap' | 'grow';

  type Props = {
    class?: string;
    mode?: Wrap;
    as?: 'ul' | 'ol';
    children?: Snippet;
    [key: string]: any;
  };

  let {
    class: className = '',
    mode,
    as = 'ul',
    children,
    ...rest
  } = $props<Props>();

  const modeClass = $derived(() => (mode === 'wrap' ? 'list-col-wrap' : mode === 'grow' ? 'list-col-grow' : ''));
</script>

<svelte:element this={as} class={cn('list', modeClass, className)} {...rest}>
  {@render children?.()}
</svelte:element>
