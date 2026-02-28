<script lang="ts">
  import type { Snippet } from 'svelte';

  type Props = {
    open?: boolean;
    title?: Snippet;
    body?: Snippet;
    actions?: Snippet;
    [key: string]: any;
  };

  let { open = $bindable(false), title, body, actions } = $props<Props>();
</script>

{#if open}
  <div class="modal modal-open">
    <div class="modal-box">
      {#if title}
        <h3 class="font-bold text-lg">{@render title()}</h3>
      {/if}
      <div class="py-4">{@render body?.()}</div>
      {#if actions}
        <div class="modal-action">{@render actions()}</div>
      {/if}
      <button type="button" class="btn" onclick={() => open = false}>Close</button>
    </div>
  </div>
{/if}
