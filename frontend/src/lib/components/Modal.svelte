<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Props = {
    class?: string;
    className?: string;
    open?: boolean;
    closeOnBackdrop?: boolean;
    onOpenChange?: (open: boolean) => void;
    children?: Snippet;
    [key: string]: any;
  };

  let { class: className = '', className: contentClass = '', open = $bindable(false), closeOnBackdrop = true, onOpenChange, children, ...rest } = $props<Props>();

  function setOpen(next: boolean) {
    open = next;
    onOpenChange?.(next);
  }
</script>

<dialog class={cn('modal', open ? 'modal-open' : '', className)} {...rest}>
  <div class={cn('modal-box', contentClass)}>
    <button class="btn btn-sm btn-circle btn-ghost absolute right-2 top-2" type="button" onclick={() => setOpen(false)}>×</button>
    {@render children?.()}
  </div>
  {#if closeOnBackdrop}
  <button type="button" class="modal-backdrop" aria-label="Close dialog" onclick={() => setOpen(false)}>
    close
  </button>
{/if}
</dialog>
