<script lang="ts">
  import Pikaday from 'pikaday';
  import { onMount } from 'svelte';
  import { cn } from '../utils/cn';

  import 'pikaday/css/pikaday.css';

  type Props = {
    children?: unknown;
    class?: string;
    variant?: 'horizontal' | 'vertical';
    date?: string | Date;
    placeholder?: string;
    onDateChange?: (selected: Date | null) => void;
    [key: string]: any;
  };

  let {
    class: className = '',
    variant = 'vertical',
    children: _children,
    date,
    placeholder = 'Select date',
    onDateChange,
    ...rest
  } = $props<Props>();

  let input: HTMLInputElement | null = $state(null);
  let inputValue = $state('');
  let picker: Pikaday | null = $state(null);

  function toDate(value: string | Date | undefined): Date | null {
    if (!value) return null;
    if (value instanceof Date) return value;
    const next = new Date(value);
    return Number.isNaN(next.getTime()) ? null : next;
  }

  onMount(() => {
    if (!input) return;
    picker = new Pikaday({
      field: input,
      format: 'YYYY-MM-DD',
      showWeekNumber: false,
      onSelect(selectedDate) {
        onDateChange?.(selectedDate);
      }
    });

    const initial = toDate(date);
    if (initial) {
      inputValue = initial.toISOString().slice(0, 10);
      picker.setDate(initial, true);
    }

    return () => {
      picker?.destroy();
      picker = null;
    };
  });

  $effect(() => {
    const next = toDate(date);
    inputValue = next ? next.toISOString().slice(0, 10) : '';

    if (!picker) return;
    const parsedDate = toDate(date);
    if (!parsedDate) return;
    const current = picker.getDate();
    if (!current || current.getTime() !== parsedDate.getTime()) {
      picker.setDate(parsedDate, true);
    }
  });
</script>

<div class={cn('calendar', variant === 'horizontal' && 'calendar-horizontal', className)}>
  <input
    type="text"
    class="input input-bordered input-sm w-full bg-transparent"
    bind:value={inputValue}
    placeholder={placeholder}
    bind:this={input}
    {...rest}
  />
</div>
