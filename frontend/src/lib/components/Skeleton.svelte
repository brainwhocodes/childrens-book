<script lang="ts">
  import { cn } from '../utils/cn';

  type Props = {
    class?: string;
    text?: boolean;
    shape?: 'circle' | 'rounded';
    [key: string]: any;
  };

  let { class: className = '', text = false, shape = 'rounded', ...rest } = $props<Props>();
  const styleClass = $derived(() => (text ? 'skeleton-text' : ''));
  const shapeClass = $derived(() => (shape === 'circle' ? 'rounded-full' : ''));
</script>

<div class={cn('skeleton', styleClass, shapeClass, className)} {...rest}></div>
