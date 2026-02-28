<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Props = {
    class?: string;
    children?: Snippet;
    [key: string]: any;
  };

  let { class: className = '', children, ...rest } = $props<Props>();
</script>

<div class={cn('join join-horizontal', className)} {...rest}>
  {@render children?.()}
</div>
