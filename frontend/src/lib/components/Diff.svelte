<script lang="ts">
  import { cn } from '../utils/cn';

  type Props = {
    class?: string;
    item1Class?: string;
    item2Class?: string;
    resizerClass?: string;
    before?: string;
    after?: string;
    [key: string]: any;
  };

  let {
    class: className = '',
    item1Class = '',
    item2Class = '',
    resizerClass = '',
    before,
    after,
    ...rest
  } = $props<Props>();
</script>

<div class={cn('diff', className)} {...rest}>
  <div class={cn('diff-item-1', item1Class)}>{before}</div>
  <div class={cn('diff-item-2', item2Class)}>{after}</div>
  <div class={cn('diff-resizer', resizerClass)}></div>
</div>
