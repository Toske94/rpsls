import type { HistoryRow } from "@/types/domain";

export type HistoryProps = {
  rows: HistoryRow[];
  onReset: () => void;
};
