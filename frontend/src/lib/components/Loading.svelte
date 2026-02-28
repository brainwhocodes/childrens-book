<script lang="ts">
  import { cn } from '../utils/cn';

  type Style = 'spinner' | 'dots' | 'ring' | 'ball' | 'bars' | 'infinity';

  type Props = {
    class?: string;
    variant?: Style;
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    [key: string]: any;
  };

  let { class: className = '', variant = 'spinner', size = 'md', ...rest } = $props<Props>();
  const variantClass = $derived(() => `loading-${variant}`);
</script>

<div class={cn('loading', variantClass, size !== 'md' && `loading-${size}`, className)} {...rest}></div>
