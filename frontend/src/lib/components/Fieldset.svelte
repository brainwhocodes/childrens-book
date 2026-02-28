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

<fieldset class={cn('fieldset', className)} {...rest}>
  {@render children?.()}
</fieldset>
