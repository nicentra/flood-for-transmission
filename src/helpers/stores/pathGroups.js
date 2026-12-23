import { derived } from 'svelte/store';
import { getPathGroups, getRecentPaths } from '~helpers/pathHelper';
import { paths } from './paths';
import { pinCommonPaths } from './pinCommonPaths';
import { recentPathsCount } from './recentPathsCount';
import { torrents } from './torrents';

// Recent paths are always read from the current torrents, they're never stored.
export const pathGroups = derived(
  [paths, torrents, pinCommonPaths, recentPathsCount],
  ([$paths, $torrents, $pinCommonPaths, $recentPathsCount]) =>
    getPathGroups({
      commonPaths: $paths,
      recentPaths: getRecentPaths($torrents),
      recentPathsCount: $recentPathsCount,
      pinCommonPaths: $pinCommonPaths,
    })
);
