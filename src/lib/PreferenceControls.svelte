<script lang="ts">
  import { onMount } from 'svelte';
  import { messages, type Preferences } from './preferences';
  let { preferences }: { preferences: Preferences } = $props();
  const labels = $derived(messages($preferences.locale));
  const dark = $derived($preferences.theme === 'dark');
  onMount(() => preferences.initialize());
</script>

<div class="preferences">
  <select
    aria-label={labels.language}
    value={$preferences.locale}
    onchange={(event) =>
      preferences.setLocale(event.currentTarget.value === 'de' ? 'de' : 'en')}
  >
    <option value="en" lang="en">English</option>
    <option value="de" lang="de">Deutsch</option>
  </select>
  <button
    type="button"
    aria-label={dark ? labels.lightMode : labels.darkMode}
    onclick={() => preferences.setTheme(dark ? 'light' : 'dark')}
  >
    <svg
      aria-hidden="true"
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
    >
      {#if dark}
        <circle cx="12" cy="12" r="4" /><path
          d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"
        />
      {:else}
        <path d="M20.5 14a9 9 0 0 1-10.6-10.6A9 9 0 1 0 20.5 14Z" />
      {/if}
    </svg>
  </button>
</div>

<style>
  .preferences {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  select,
  button {
    font: inherit;
    color: var(--ts-text);
    background: var(--ts-surface);
    border: 1px solid var(--ts-border);
    border-radius: 0.8rem;
    min-height: 44px;
    padding: 0 0.7rem;
    cursor: pointer;
  }
  button {
    display: grid;
    place-items: center;
    min-width: 44px;
  }
  :is(select, button):focus-visible {
    outline: 2px solid var(--ts-focus);
    outline-offset: 2px;
  }
</style>
