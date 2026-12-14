"use client";

import { createContext } from "react";

export type SliderVariant = "line" | "fill";

export const DEFAULT_VARIANT: SliderVariant = "line";

export const VariantContext = createContext<SliderVariant>(DEFAULT_VARIANT);
