import type { ReactNode } from "react";

export type ChoiceButtonProps = {
  id: number;
  label: string;
  icon: ReactNode;
  onPick: (id: number) => void;
};
