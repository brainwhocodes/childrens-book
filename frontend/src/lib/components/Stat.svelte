<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Props = {
    class?: string;
    title?: Snippet;
    value?: Snippet;
    desc?: Snippet;
    figure?: Snippet;
    actions?: Snippet;
    direction?: 'horizontal' | 'vertical';
    compact?: boolean;
    [key: string]: any;
  };

  let {
    class: className = '',
    title,
    value,
    desc,
    figure,
    actions,
    direction = 'vertical',
    compact = false,
    ...rest
  } = $props<Props>();

  const verticalClass = $derived(() => (direction === 'vertical' ? 'stats-vertical' : 'stats-horizontal'));
</script>

<div class={cn('stats', compact && 'stats-compact', verticalClass, className)} {...rest}>
  {#if figure}<div class="stat-figure">{@render figure()}</div>{/if}
  <div class="stat">
    {#if title}<div class="stat-title">{@render title()}</div>{/if}
    {#if value}<div class="stat-value">{@render value()}</div>{/if}
    {#if desc}<div class="stat-desc">{@render desc()}</div>{/if}
  </div>
  {#if actions}<div class="stat-actions">{@render actions()}</div>{/if}
</div>
