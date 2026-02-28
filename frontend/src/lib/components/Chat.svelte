<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Props = {
    class?: string;
    side?: 'start' | 'end';
    color?: 'neutral' | 'primary' | 'secondary' | 'accent' | 'info' | 'success' | 'warning' | 'error';
    image?: string;
    name?: string;
    time?: string;
    children?: Snippet;
    footer?: Snippet;
    [key: string]: any;
  };

  let {
    class: className = '',
    side = 'start',
    color,
    image,
    name,
    time,
    children,
    footer,
    ...rest
  } = $props<Props>();
  const sideClass = $derived(() => (side === 'end' ? 'chat-end' : 'chat-start'));
  const bubbleClass = $derived(() => (color ? `chat-bubble-${color}` : ''));
</script>

<div class={cn('chat', sideClass, className)} {...rest}>
  {#if image}
    <div class="chat-image avatar"><img src={image} alt={name || 'avatar'} /></div>
  {/if}
  <div class="chat-header">{name}{#if time} <time>{time}</time>{/if}</div>
  <div class={cn('chat-bubble', bubbleClass)}>{@render children?.()}</div>
  <div class="chat-footer">{@render footer?.()}</div>
</div>
