<script lang="ts">
  export let storyComponent: unknown;
  export let storyProps: Record<string, unknown> = {};
  export let slotContent = '';
</script>

<svelte:component this={storyComponent} {...storyProps}>
  {@html slotContent}
</svelte:component>
