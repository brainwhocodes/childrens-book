<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Props = {
    class?: string;
    src?: string;
    alt?: string;
    children?: Snippet;
    [key: string]: any;
  };

  let {
    class: className = '',
    src,
    alt = '',
    children,
    ...rest
  } = $props<Props>();
</script>

<div class={cn('mockup-browser', className)} {...rest}>
  <div class="mockup-browser-toolbar"></div>
  <div class="mockup-browser-screen">
    {#if src}
      <img src={src} alt={alt} />
    {:else}
      {@render children?.()}
    {/if}
  </div>
</div>
