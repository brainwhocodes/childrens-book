<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Presence = 'online' | 'offline' | 'placeholder';
  type Size = 'xs' | 'sm' | 'md' | 'lg';

  type Props = {
    class?: string;
    presence?: Presence;
    size?: Size;
    src?: string;
    alt?: string;
    fallback?: Snippet;
    [key: string]: any;
  };

  let { class: className = '', presence, size = 'md', src = '', alt = '', fallback, ...rest } = $props<Props>();
  const presenceClass = $derived(
    () =>
      presence === 'online' ? 'avatar-online'
      : presence === 'offline' ? 'avatar-offline'
      : presence === 'placeholder' ? 'avatar-placeholder'
      : ''
  );
  const sizeClass = $derived(() => (size !== 'md' ? `w-${size}` : ''));
</script>

<div class={cn('avatar', presenceClass, sizeClass, className)} {...rest}>
  <div>
    {#if src}
      <img src={src} alt={alt} />
    {:else if fallback}
      <span>{@render fallback()}</span>
    {/if}
  </div>
</div>
