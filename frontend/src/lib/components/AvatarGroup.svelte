<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Props = {
    class?: string;
    vertical?: boolean;
    children?: Snippet;
    [key: string]: any;
  };

  let { class: className = '', vertical = false, children, ...rest } = $props<Props>();
</script>

<div class={cn('avatar-group', vertical ? 'avatar-group-vertical' : '', className)} {...rest}>
  {@render children?.()}
</div>
