<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Placement =
    | 'top'
    | 'middle'
    | 'bottom'
    | 'start'
    | 'center'
    | 'end';

  type Props = {
    class?: string;
    placement?: Placement[];
    itemClass?: string;
    item?: Snippet;
    children?: Snippet;
    [key: string]: any;
  };

  let {
    class: className = '',
    placement = [],
    itemClass = '',
    item,
    children,
    ...rest
  } = $props<Props>();

  const placementClass = $derived(() => placement.map((p) => `indicator-${p}`).join(' '));
</script>

<div class={cn('indicator', className)} {...rest}>
  {#if item}
    <span class={cn('indicator-item', placementClass, itemClass)}>
      {@render item()}
    </span>
  {/if}
  {@render children?.()}
</div>
