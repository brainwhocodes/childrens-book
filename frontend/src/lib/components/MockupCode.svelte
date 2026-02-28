<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Props = {
    class?: string;
    language?: 'html' | 'ts' | 'js' | 'bash';
    children?: Snippet;
    [key: string]: any;
  };

  let { class: className = '', language = 'html', children, ...rest } = $props<Props>();
</script>

<pre class={cn('mockup-code', className)} data-language={language} {...rest}>
  {@render children?.()}
</pre>
