<script lang="ts">
  import { cn } from '../utils/cn';

  type Color = 'neutral' | 'primary' | 'secondary' | 'accent' | 'info' | 'success' | 'warning' | 'error';

  type Props = {
    class?: string;
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    value?: number;
    count?: number;
    color?: Color;
    half?: boolean;
    hidden?: boolean;
    [key: string]: any;
  };

  let {
    class: className = '',
    value = $bindable(0),
    count = 5,
    color,
    size = 'md',
    half = false,
    hidden = false,
    ...rest
  } = $props<Props>();

  const tokens = $derived(() =>
    className
      .split(/\s+/)
      .map((token) => token.trim())
      .filter(Boolean)
  );

  const isHalf = $derived(() => half || tokens.includes('rating-half'));
  const showHiddenInput = $derived(() => hidden || tokens.includes('rating-hidden'));
  const inputName = $derived(() => (typeof rest.name === 'string' && rest.name ? rest.name : `rating-${count}`));
  const ids = $derived(() =>
    Array.from({ length: isHalf ? count * 2 : count }, (_, index) => (isHalf ? (index + 1) / 2 : index + 1))
  );
  const starColor = $derived(() => (color ? `bg-${color}-500` : ''));
  const sizeClass = $derived(() => (size && size !== 'md' ? `rating-${size}` : ''));
  const containerColor = $derived(() => (color ? `rating-${color}` : ''));
  const hiddenClass = $derived(() => (hidden ? 'rating-hidden' : ''));
  const halfClass = $derived(() => (isHalf ? 'rating-half' : ''));

  const buildHalfClass = (value: number) => `mask-star-2 ${value % 1 === 0.5 ? 'mask-half-1' : 'mask-half-2'}`.trim();
</script>

<div class={cn('rating', halfClass, hiddenClass, containerColor, sizeClass, className)}>
  {#each ids as ratingValue}
    {#if isHalf}
      <input
        type="radio"
        name={inputName}
        class={cn('mask', buildHalfClass(ratingValue), starColor, ratingValue === 0.5 && showHiddenInput ? 'rating-hidden' : '')}
        aria-label={`${ratingValue} star`}
        checked={value === ratingValue}
        onchange={() => (value = ratingValue)}
        {...rest}
      />
    {:else}
      <input
        type="radio"
        name={inputName}
        class={cn('mask', 'mask-star', starColor)}
        checked={value === ratingValue}
        onchange={() => (value = ratingValue)}
        {...rest}
      />
    {/if}
  {/each}
</div>
