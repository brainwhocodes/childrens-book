<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

  type Props = {
    class?: string;
    className?: string;
    titleClass?: string;
    actionsClass?: string;
    bodyClass?: string;
    size?: Size;
    title?: Snippet;
    actions?: Snippet;
    children?: Snippet;
    [key: string]: any;
  };

  let {
    class: className = '',
    size = 'md',
    titleClass = '',
    bodyClass = '',
    actionsClass = '',
    title,
    actions,
    children,
    ...rest
  } = $props<Props>();
</script>

<article class={cn('card', size !== 'md' && `card-${size}`, className)} {...rest}>
  <div class={cn('card-title', titleClass)}>{@render title?.()}</div>
  <div class={cn('card-body', bodyClass)}>{@render children?.()}</div>
  <div class={cn('card-actions', actionsClass)}>{@render actions?.()}</div>
</article>
