<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Props = {
    class?: string;
    toolbar?: boolean;
    children?: Snippet;
    [key: string]: any;
  };

  let { class: className = '', toolbar = true, children, ...rest } = $props<Props>();
</script>

<div class={cn('mockup-window', className)} {...rest}>
  {#if toolbar}<div class="mockup-window-toolbar"></div>{/if}
  {@render children?.()}
</div>
