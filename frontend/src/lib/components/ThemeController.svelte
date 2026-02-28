<script lang="ts">
  import { cn } from '../utils/cn';

  type Props = {
    class?: string;
    value?: string;
    name?: string;
    [key: string]: any;
  };

  let {
    class: className = '',
    value = 'light',
    name = 'theme',
    ...rest
  } = $props<Props>();
</script>

<label class={cn('theme-controller', className)}>
  <input type="checkbox" role="switch" value={value} name={name} {...rest} />
</label>
