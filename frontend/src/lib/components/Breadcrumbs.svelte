<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Props = {
    class?: string;
    placement?: 'start' | 'center' | 'end';
    vertical?: boolean;
    children?: Snippet;
    [key: string]: any;
  };

  let { class: className = '', placement, vertical = false, children, ...rest } = $props<Props>();
</script>

<nav class={cn('breadcrumbs', placement && `place-${placement}`, vertical ? 'breadcrumbs-vertical' : '', className)} {...rest}>
  <ul>
    {@render children?.()}
  </ul>
</nav>
