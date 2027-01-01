<script lang="ts">
  import type { PrimaryAction } from '../types';
  import { safeHref } from '../navigation';
  let { action, mobile=false }: { action:PrimaryAction; mobile?:boolean } = $props();
</script>
{#snippet label()}
  {#if action.icon}<action.icon size={21} aria-hidden="true"/>{/if}
  <span>{action.label}</span>
{/snippet}
{#if action.href && safeHref(action.href)}
  <a class={['ts-action', { 'ts-mobile-action': mobile }]} href={action.href}>{@render label()}</a>
{:else if !action.href}
  <button class={['ts-action', { 'ts-mobile-action': mobile }]} type="button" onclick={action.onclick}>{@render label()}</button>
{/if}
