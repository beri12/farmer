declare module "react-collapse" {
  import type { FC, ReactNode } from "react";
  export const Collapse: FC<{ isOpened?: boolean; children?: ReactNode }>;
}

declare module "react-range-slider-input" {
  import type { FC } from "react";
  const RangeSlider: FC<Record<string, unknown>>;
  export default RangeSlider;
}
