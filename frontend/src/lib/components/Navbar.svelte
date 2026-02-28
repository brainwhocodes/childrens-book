<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Props = {
    class?: string;
    brand?: string;
    sticky?: boolean;
    start?: Snippet;
    center?: Snippet;
    end?: Snippet;
    [key: string]: any;
  };

  let { class: className = '', sticky = false, start, center, end, ...rest } = $props<Props>();
</script>

<div class={cn('navbar', sticky && 'sticky', className)} {...rest}>
  <div class="navbar-start">{@render start?.()}</div>
  <div class="navbar-center">{@render center?.()}</div>
  <div class="navbar-end">{@render end?.()}</div>
</div>
