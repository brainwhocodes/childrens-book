<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Props = {
    class?: string;
    frontCamera?: boolean;
    src?: string;
    alt?: string;
    children?: Snippet;
    [key: string]: any;
  };

  let { class: className = '', frontCamera = true, src, alt = '', children, ...rest } = $props<Props>();
</script>

<div class={cn('mockup-phone', className)} {...rest}>
  {#if frontCamera}<div class="mockup-phone-camera"></div>{/if}
  <div class="mockup-phone-display">
    {#if src}<img src={src} alt={alt} />{:else}{@render children?.()}{/if}
  </div>
</div>
