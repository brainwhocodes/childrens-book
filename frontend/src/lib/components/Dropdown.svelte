<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Placement = 'start' | 'center' | 'end' | 'top' | 'bottom' | 'left' | 'right';

  type Props = {
    class?: string;
    open?: boolean;
    hover?: boolean;
    closeOnClick?: boolean;
    placement?: Placement;
    mode?: 'popover' | 'details' | 'focus';
    as?: string;
    summary?: Snippet;
    children?: Snippet;
    trigger?: Snippet;
    onOpenChange?: (open: boolean) => void;
    [key: string]: any;
  };

  let {
    class: className = '',
    open = $bindable(false),
    hover = false,
    closeOnClick = false,
    placement,
    mode = 'details',
    as = 'div',
    summary,
    trigger,
    children,
    onOpenChange,
    ...rest
  } = $props<Props>();

  function setOpen(next: boolean) {
    open = next;
    onOpenChange?.(next);
  }

  function handleToggleKeydown(event: KeyboardEvent) {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    setOpen(!open);
  }

  function handleCloseKeydown(event: KeyboardEvent) {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    if (closeOnClick) {
      setOpen(false);
    }
  }
</script>

{#if mode === 'details'}
  <details
    open={open}
    class={cn('dropdown', hover && 'dropdown-hover', open && 'dropdown-open', placement && `dropdown-${placement}`, className)}
    {...rest}
    onclick={(e) => e.preventDefault()}
  >
    <summary class="btn btn-ghost btn-sm" onclick={() => setOpen(!open)}>
      {#if summary}
        {@render summary()}
      {:else if trigger}
        {@render trigger()}
      {/if}
    </summary>
      <div class="dropdown-content">
        <div
          role="button"
          tabindex="0"
          onclick={() => closeOnClick && setOpen(false)}
          onkeydown={handleCloseKeydown}
        >
	        {#if children}
	          {@render children()}
	        {/if}
	      </div>
	    </div>
  </details>
{:else}
  <svelte:element this={as} class={cn('dropdown', hover && 'dropdown-hover', open && 'dropdown-open', placement && `dropdown-${placement}`, className)} {...rest}>
	    <div
	      class="dropdown-trigger"
	      role="button"
	      tabindex="0"
	      onclick={() => setOpen(!open)}
	      onkeydown={handleToggleKeydown}
	    >
	      {#if summary}
	        {@render summary()}
	      {:else if trigger}
        {@render trigger()}
      {/if}
    </div>
	    <div
	      class="dropdown-content"
	      role="button"
	      tabindex="0"
	      onclick={() => closeOnClick && setOpen(false)}
	      onkeydown={handleCloseKeydown}
	    >
	      {#if children}
	        {@render children()}
	      {/if}
    </div>
  </svelte:element>
{/if}
