import { createContext, useContext, type ReactNode } from "react";

export type PurchasePriceRequest = {
  title?: string;
  name: string;
  image?: string;
  marketPrice: number | null;
  initialPurchasePrice?: number | null;
  initialQuantity?: number;
  preview?: ReactNode;
  currency?: string;
};

export type PurchasePriceDialogResult = {
  purchasePrice: number;
  quantity: number;
};

export type PurchasePriceDialogContextValue = {
  requestPurchasePrice: (
    request: PurchasePriceRequest,
  ) => Promise<PurchasePriceDialogResult | null>;
};

export const PurchasePriceDialogContext =
  createContext<PurchasePriceDialogContextValue | null>(null);

export function usePurchasePriceDialog() {
  return useContext(PurchasePriceDialogContext);
}
