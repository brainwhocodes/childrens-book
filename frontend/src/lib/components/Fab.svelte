<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Props = {
    class?: string;
    flower?: boolean;
    mainAction?: Snippet;
    children?: Snippet;
    [key: string]: any;
  };

  let {
    class: className = '',
    flower = false,
    mainAction,
    children,
    ...rest
  } = $props<Props>();
</script>

<div class={cn('fab', flower && 'fab-flower', className)} {...rest}>
  {#if mainAction}
    <button class="fab-main-action">{@render mainAction()}</button>
  {/if}
  <div class="fab-close">{@render children?.()}</div>
</div>
