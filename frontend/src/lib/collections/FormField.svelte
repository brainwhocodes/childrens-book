<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Props = {
    class?: string;
    label?: Snippet;
    hint?: Snippet;
    error?: Snippet;
    children?: Snippet;
    [key: string]: any;
  };

  let {
    class: className = '',
    label,
    hint,
    error,
    children,
    ...rest
  } = $props<Props>();
</script>

<label class={cn('form-control w-full', className)} {...rest}>
  {#if label}
    <div class="label"><span class="label-text">{@render label()}</span></div>
  {/if}

  {@render children?.()}

  {#if hint || error}
    <div class="label">
      {#if hint}<span class="label-text-alt">{@render hint()}</span>{/if}
      {#if error}<span class="label-text-alt text-error">{@render error()}</span>{/if}
    </div>
  {/if}
</label>
