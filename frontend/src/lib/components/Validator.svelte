<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Props = {
    class?: string;
    hint?: Snippet;
    children?: Snippet;
    [key: string]: any;
  };

  let {
    class: className = '',
    hint,
    children,
    ...rest
  } = $props<Props>();
</script>

<div class={cn('validator', className)} {...rest}>
  <div>{@render children?.()}</div>
  {#if hint}
    <p class="validator-hint">{@render hint()}</p>
  {/if}
</div>
