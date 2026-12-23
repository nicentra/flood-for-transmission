<script>
  import { pathGroups, modals, contextMenu } from '~helpers/stores';
  import { Settings } from '~components/Modal';

  export let onPathSelect;
  export let onItemClick;

  function onFallbackClick() {
    modals.open({
      component: Settings,
      large: true,
      props: { activePageId: 'user-interface' },
    });
    contextMenu.close();
  }
</script>

{#each $pathGroups as group, index (index)}
  {#if index > 0}<hr />{/if}
  {#each group as path (path)}
    <li on:click={() => onItemClick(onPathSelect, [path])}>{path}</li>
  {/each}
{:else}
  <li on:click={onFallbackClick}>
    No paths to show yet, click here to add common paths.
  </li>
{/each}
