import type { ReactNode } from "react";
import type { ChoiceName } from "@/types/domain";

export type PentagonItem = { id: number; name: ChoiceName; icon: ReactNode };

export type Suggestion = { id: number; name: ChoiceName };

export type PentagonProps = {
  items: PentagonItem[];
  onPick: (id: number) => void;
  order?: ChoiceName[];
  radiusPct?: number;
  onSuggest?: () => Promise<Suggestion>;
};
