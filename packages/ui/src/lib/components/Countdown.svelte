<script lang="ts">
  import { onMount } from 'svelte';

  let {
    to,
    end = '',
    labels = { days: 'Days', hours: 'Hours', minutes: 'Minutes', seconds: 'Seconds' },
    live = 'Live now',
    over = 'Thank you for coming',
    class: klass = ''
  }: {
    /** ISO date-time the countdown runs to. */
    to: string;
    /** Optional ISO end time; between `to` and `end` the live message shows. */
    end?: string;
    labels?: { days: string; hours: string; minutes: string; seconds: string };
    live?: string;
    over?: string;
    class?: string;
  } = $props();

  const target = $derived(new Date(to).getTime());
  const finish = $derived(end ? new Date(end).getTime() : target);

  // Pre-rendered HTML shows dashes; the real numbers appear once the page runs.
  let now = $state<number | null>(null);

  onMount(() => {
    now = Date.now();
    const id = setInterval(() => (now = Date.now()), 1000);
    return () => clearInterval(id);
  });

  const left = $derived(now === null ? null : Math.max(0, target - now));
  const phase = $derived(
    now === null ? 'pending' : now < target ? 'counting' : now < finish ? 'live' : 'over'
  );

  const pad = (n: number) => String(n).padStart(2, '0');
  const parts = $derived.by(() => {
    if (left === null) return ['--', '--', '--', '--'];
    const s = Math.floor(left / 1000);
    return [
      String(Math.floor(s / 86400)),
      pad(Math.floor(s / 3600) % 24),
      pad(Math.floor(s / 60) % 60),
      pad(s % 60)
    ];
  });
  const names = $derived([labels.days, labels.hours, labels.minutes, labels.seconds]);
</script>

{#if phase === 'live' || phase === 'over'}
  <p class={`text-center text-2xl font-extrabold text-white md:text-3xl ${klass}`} role="status">
    {phase === 'live' ? live : over}
  </p>
{:else}
  <div class={`grid grid-cols-4 gap-2 sm:gap-4 ${klass}`} role="timer" aria-live="off">
    {#each parts as part, i}
      <div class="count-box">
        <span class="count-num">{part}</span>
        <span class="count-label">{names[i]}</span>
      </div>
    {/each}
  </div>
{/if}
