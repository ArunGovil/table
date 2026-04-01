export interface Column {
  key: string;
  header: string;
}

export interface Level {
  columns: Column[];
  childrenKey?: string;
}

export interface VirtualCell {
  columnKey: string;
  value: unknown;
  rowspan: number;
}

export interface VirtualTable {
  headers: { key: string; label: string }[];
  rows: VirtualCell[][];
}
