import type { Level, VirtualCell, VirtualTable } from "./types";

type DataNode = Record<string, unknown>;

function countLeaves(
  node: DataNode,
  levelIndex: number,
  levels: Level[],
): number {
  if (levelIndex === levels.length - 1) return 1;
  const children = (node[levels[levelIndex].childrenKey!] as DataNode[]) ?? [];
  if (children.length === 0) return 1;
  return children.reduce(
    (sum, child) => sum + countLeaves(child, levelIndex + 1, levels),
    0,
  );
}

function emitRows(
  node: DataNode,
  levelIndex: number,
  levels: Level[],
  inherited: VirtualCell[],
  rows: VirtualCell[][],
): void {
  const level = levels[levelIndex];
  const rowspan = countLeaves(node, levelIndex, levels);

  const cells: VirtualCell[] = level.columns.map((col) => ({
    columnKey: col.key,
    value: node[col.key],
    rowspan,
  }));

  if (levelIndex === levels.length - 1) {
    rows.push([...inherited, ...cells]);
    return;
  }

  const children = (node[level.childrenKey!] as DataNode[]) ?? [];
  children.forEach((child, i) => {
    emitRows(
      child,
      levelIndex + 1,
      levels,
      i === 0 ? [...inherited, ...cells] : [],
      rows,
    );
  });
}

export function render(levels: Level[], data: DataNode[]): VirtualTable {
  const headers = levels.flatMap((level) =>
    level.columns.map((col) => ({ key: col.key, label: col.header })),
  );
  const rows: VirtualCell[][] = [];
  for (const node of data) {
    emitRows(node, 0, levels, [], rows);
  }
  return { headers, rows };
}
