"use client";

import { createContext } from "react";

export type TabsVariant = "fill" | "line";

export const DEFAULT_VARIANT: TabsVariant = "fill";

export const VariantContext = createContext<TabsVariant>(DEFAULT_VARIANT);
