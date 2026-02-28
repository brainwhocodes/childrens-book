<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Props = {
    class?: string;
    value?: string | string[];
    multiple?: boolean;
    onReset?: () => void;
    children?: Snippet;
    [key: string]: any;
  };

  let {
    class: className = '',
    value = $bindable(''),
    multiple = false,
    onReset,
    children,
    ...rest
  } = $props<Props>();

  function handleReset() {
    value = multiple ? [] : '';
    onReset?.();
  }
</script>

<div class={cn('filter', className)} {...rest}>
  <button type="button" class="btn btn-sm btn-ghost" onclick={handleReset}>Clear</button>
  {@render children?.()}
</div>
