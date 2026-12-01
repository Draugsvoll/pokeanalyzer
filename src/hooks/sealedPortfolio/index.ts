import { useNotification } from "../../context/notificationContextValue";
import type { PokeTraceSealedCatalogProduct } from "../../../shared/pokeTraceSealed";
import { useAuth } from "../../context/authContextValue";
import { usePortfolioCache } from "../../context/portfolioCacheContextValue";
import {
  addPortfolioItem,
  removePortfolioItem,
  updatePortfolioItemQuantity,
  updatePortfolioItemDetails,
} from "../../services/portfolioApi";
import { logClientError } from "../../utils/logClientError";
import { usePurchasePriceDialog } from "../../context/purchasePriceDialogContext";
import type { ReactNode } from "react";

export function useSealedPortfolio() {
  const { user: authUser } = useAuth();
  const { showNotification } = useNotification();
  const {
    upsertPortfolioReference,
    removePortfolioReference,
    runMutation,
    isItemSaved,
  } = usePortfolioCache();
  const purchasePriceDialog = usePurchasePriceDialog();

  const saveSealedToPortfolio = async (
    product: PokeTraceSealedCatalogProduct,
    preview?: ReactNode,
  ) => {
    if (!authUser) return false;

    let purchasePrice: number | undefined;
    let quantity = 1;
    if (!isItemSaved("sealed", product.id)) {
      const enteredPrice = purchasePriceDialog
        ? await purchasePriceDialog.requestPurchasePrice({
            name: product.name,
            image: product.image,
            marketPrice: product.price,
            preview,
            currency: product.currency,
          })
        : { purchasePrice: product.price ?? 0, quantity: 1 };
      if (enteredPrice == null) return false;
      purchasePrice = enteredPrice.purchasePrice;
      quantity = enteredPrice.quantity;
    }

    return runMutation("sealed", product.id, async () => {
      try {
        const response = await addPortfolioItem(
          "sealed",
          product.id,
          authUser.uid,
          purchasePrice,
          quantity,
        );
        if (
          !upsertPortfolioReference(response.entry, {
            ...product,
            ...response.entry,
            type: "sealed",
          })
        )
          return false;
        showNotification(
          response.created ? "Added to portfolio" : "Already in portfolio",
        );
        return true;
      } catch (error) {
        logClientError("Failed to save sealed product", error);
        showNotification(
          "We couldn't save this sealed product. Please try again.",
          "error",
        );
        return false;
      }
    });
  };

  const removeSealedFromPortfolio = async (
    productId: string,
    requireConfirmation = true,
  ) => {
    if (!authUser) return false;

    return runMutation("sealed", productId, async () => {
      if (
        requireConfirmation &&
        !window.confirm("Remove this sealed product from your collection?")
      ) {
        return false;
      }

      try {
        await removePortfolioItem("sealed", productId, authUser.uid);
        if (!removePortfolioReference("sealed", productId)) return false;
        showNotification("Removed from portfolio");
        return true;
      } catch (error) {
        logClientError("Failed to remove sealed product", error);
        showNotification(
          "We couldn't remove this sealed product. Please try again.",
          "error",
        );
        return false;
      }
    });
  };

  const updateSealedQuantity = async (productId: string, quantity: number) => {
    if (!authUser || quantity < 1) return false;

    return runMutation("sealed", productId, async () => {
      try {
        const entry = await updatePortfolioItemQuantity(
          "sealed",
          productId,
          quantity,
          authUser.uid,
        );
        if (!upsertPortfolioReference(entry)) return false;
        showNotification("Portfolio updated");
        return true;
      } catch (error) {
        logClientError("Failed to update sealed product quantity", error);
        showNotification(
          "We couldn't update the sealed product quantity. Please try again.",
          "error",
        );
        return false;
      }
    });
  };

  const updateSealedPurchasePrice = async (
    productId: string,
    purchasePrice: number,
    quantity: number,
  ) => {
    if (
      !authUser ||
      !Number.isFinite(purchasePrice) ||
      purchasePrice < 0 ||
      !Number.isInteger(quantity) ||
      quantity < 1
    )
      return false;

    return runMutation("sealed", productId, async () => {
      try {
        const entry = await updatePortfolioItemDetails(
          "sealed",
          productId,
          purchasePrice,
          quantity,
          authUser.uid,
        );
        if (!upsertPortfolioReference(entry)) return false;
        showNotification("Portfolio updated");
        return true;
      } catch (error) {
        logClientError("Failed to update sealed product", error);
        showNotification(
          "We couldn't update this sealed product. Please try again.",
          "error",
        );
        return false;
      }
    });
  };

  return {
    saveSealedToPortfolio,
    removeSealedFromPortfolio,
    updateSealedQuantity,
    updateSealedPurchasePrice,
  };
}
