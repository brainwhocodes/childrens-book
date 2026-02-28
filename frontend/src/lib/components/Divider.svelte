<script lang="ts">
  import { cn } from '../utils/cn';

  type Variant =
    | 'neutral'
    | 'primary'
    | 'secondary'
    | 'accent'
    | 'success'
    | 'warning'
    | 'info'
    | 'error';
  type Direction = 'horizontal' | 'vertical';
  type Placement = 'start' | 'end';

  type Props = {
    direction?: Direction;
    variant?: Variant;
    placement?: Placement;
    class?: string;
    [key: string]: any;
  };

  let {
    direction = 'horizontal',
    variant,
    placement,
    class: className = '',
    ...rest
  } = $props<Props>();
</script>

<div
  class={cn(
    'divider',
    variant && `divider-${variant}`,
    direction === 'vertical' ? 'divider-vertical' : 'divider-horizontal',
    placement && `divider-${placement}`,
    className
  )}
  {...rest}
></div>
