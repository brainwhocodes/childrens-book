<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Props = {
    class?: string;
    active?: boolean;
    activeClass?: boolean;
    rotate?: boolean;
    flip?: boolean;
    on?: Snippet;
    off?: Snippet;
    indeterminate?: Snippet;
    [key: string]: any;
  };

  let {
    class: className = '',
    active = $bindable(false),
    rotate = false,
    flip = false,
    on,
    off,
    indeterminate,
    ...rest
  } = $props<Props>();
</script>

<label
  class={cn('swap', active && 'swap-active', rotate && 'swap-rotate', flip && 'swap-flip', className)}
  {...rest}
>
  <input type="checkbox" bind:checked={active} aria-live="polite" />
  {#if on}
    <div class="swap-on">{@render on()}</div>
  {/if}
  {#if off}
    <div class="swap-off">{@render off()}</div>
  {/if}
  {#if indeterminate}
    <div class="swap-indeterminate">{@render indeterminate()}</div>
  {/if}
</label>
