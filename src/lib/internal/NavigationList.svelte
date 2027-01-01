<script lang="ts">
  import type { Destination, NavigationGroup } from '../types';
  import DestinationLink from './DestinationLink.svelte';
  let { destinations, groups, activeId, onclick }: { destinations: Destination[]; groups: NavigationGroup[]; activeId?: string; onclick: (event:MouseEvent, destination:Destination)=>void } = $props();
  let ungrouped = $derived(destinations.filter(d=>!d.groupId || !groups.some(g=>g.id===d.groupId)));
  let grouped = $derived(groups.map(group => ({
    group,
    items: destinations.filter(d => d.groupId === group.id)
  })));
</script>
{#each ungrouped as destination (destination.id)}<DestinationLink {destination} active={activeId===destination.id} {onclick}/>{/each}
{#each grouped as { group, items } (group.id)}
  {#if items.length}
    <section class="ts-nav-group" aria-label={group.label}>
      <h2 class="ts-section-label">{group.label}</h2>
      {#each items as destination (destination.id)}<DestinationLink {destination} active={activeId===destination.id} {onclick}/>{/each}
    </section>
  {/if}
{/each}
