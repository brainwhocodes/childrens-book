<script lang="ts">
  import { cn } from '../utils/cn';

  type TimeStyle = 'mono' | 'block';

  type Props = {
    class?: string;
    value?: string | number;
    style?: TimeStyle;
    [key: string]: any;
  };

  let { class: className = '', value = '00', style = 'mono', ...rest } = $props<Props>();
  const styleClass = $derived(() => (style === 'block' ? 'countdown-block' : ''));
</script>

<span class={cn('countdown', styleClass, className)} {...rest}>
  <span style={`--value:${value};`}>{value}</span>
</span>
