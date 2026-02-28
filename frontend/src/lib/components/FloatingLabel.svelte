<script lang="ts">
  import type { Snippet } from 'svelte';

  type Props = {
    class?: string;
    children?: Snippet;
    [key: string]: any;
  };

  let { class: className = '', children, ...rest } = $props<Props>();
</script>

<div class={'floating-label ' + (className || '')} {...rest}>
  {@render children?.()}
</div>
