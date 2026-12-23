import {
  TRANSMISSION_COLUMN_ADDED,
  TRANSMISSION_COLUMN_DOWNLOAD_DIR,
} from '~helpers/constants/columns';

// Keeps the slash of root paths such as "/" and "C:/"
const stripTrailingSlashes = (path) => path.replace(/([^:])\/+$/, '$1');

const excludePaths = (paths, excludedPaths) => {
  const excluded = new Set(excludedPaths.map(stripTrailingSlashes));
  return paths.filter((path) => !excluded.has(stripTrailingSlashes(path)));
};

/**
 * Lists every folder the torrents download to once, starting with the folder
 * that most recently got a torrent added to it.
 */
export const getRecentPaths = (torrents) => {
  const lastAddedByPath = new Map();
  torrents.forEach((torrent) => {
    const downloadDir = torrent[TRANSMISSION_COLUMN_DOWNLOAD_DIR];
    if (!downloadDir) return;

    const path = stripTrailingSlashes(downloadDir);
    const added = torrent[TRANSMISSION_COLUMN_ADDED] ?? 0;
    lastAddedByPath.set(path, Math.max(added, lastAddedByPath.get(path) ?? 0));
  });

  return Array.from(lastAddedByPath)
    .sort(
      ([pathA, addedA], [pathB, addedB]) =>
        // Torrents added in the same second need a stable order, the torrents
        // themselves are reordered on every update.
        addedB - addedA || pathA.localeCompare(pathB)
    )
    .map(([path]) => path);
};

/**
 * Groups the paths in the order they should be shown. A path that is both
 * common and recent is only part of the first group.
 */
export const getPathGroups = ({
  commonPaths,
  recentPaths,
  recentPathsCount,
  pinCommonPaths,
}) => {
  const uniqueCommonPaths = Array.from(new Set(commonPaths));
  let groups;
  if (pinCommonPaths) {
    groups = [
      uniqueCommonPaths,
      excludePaths(recentPaths, uniqueCommonPaths).slice(0, recentPathsCount),
    ];
  } else {
    const shownRecentPaths = recentPaths.slice(0, recentPathsCount);
    groups = [
      shownRecentPaths,
      excludePaths(uniqueCommonPaths, shownRecentPaths),
    ];
  }
  return groups.filter((group) => group.length);
};
