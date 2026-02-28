<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../utils/cn';

  type Props = {
    class?: string;
    style?: 'box' | 'border' | 'lift';
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    placement?: 'top' | 'bottom';
    active?: boolean;
    disabled?: boolean;
    children?: Snippet;
    [key: string]: any;
  };

  let {
    class: className = '',
    style,
    size = 'md',
    placement,
    active = false,
    disabled = false,
    children,
    ...rest
  } = $props<Props>();

  const styleClass = $derived(
    () =>
      style === 'box' ? 'tabs-box'
      : style === 'border' ? 'tabs-border'
      : style === 'lift' ? 'tabs-lift'
      : ''
  );
  const placementClass = $derived(() => (placement ? `tabs-${placement}` : ''));
</script>

<div
  class={cn(
    'tabs',
    styleClass,
    size !== 'md' && `tabs-${size}`,
    placementClass,
    active && 'tab-active',
    disabled && 'tabs-disabled',
    className
  )}
  {...rest}
>
  {@render children?.()}
</div>
