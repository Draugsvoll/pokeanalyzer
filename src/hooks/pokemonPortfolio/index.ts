import { useNotification } from "../../context/notificationContextValue";
import { useAuth } from "../../context/authContextValue";
import { usePortfolioCache } from "../../context/portfolioCacheContextValue";
import type { PokemonCard } from "../../types/pokemon";
import { logClientError } from "../../utils/logClientError";
import { usePurchasePriceDialog } from "../../context/purchasePriceDialogContext";
import { resolvePokeTraceCardPrice } from "../../utils/pokeTracePricing";
import type { ReactNode } from "react";
import {
  addPortfolioCard,
  removePortfolioCard,
  updatePortfolioCardQuantity,
  updatePortfolioCardDetails,
} from "../../services/portfolioApi";

export function usePokemonPortfolio() {
  const { user: authUser } = useAuth();
  const { showNotification } = useNotification();
  const {
    upsertPortfolioReference,
    removePortfolioReference,
    runMutation,
    isItemSaved,
  } = usePortfolioCache();
  const purchasePriceDialog = usePurchasePriceDialog();

  const savePokemonToPortfolio = async (
    card: PokemonCard,
    preview?: ReactNode,
  ) => {
    if (!authUser) return false;

    const marketPrice = resolvePokeTraceCardPrice(card)?.price;
    let purchasePrice: number | undefined;
    let quantity = 1;
    if (!isItemSaved("single", card.id)) {
      const enteredPrice = purchasePriceDialog
        ? await purchasePriceDialog.requestPurchasePrice({
            name: card.name,
            image: card.image,
            marketPrice: marketPrice ?? null,
            preview,
            currency: "USD",
          })
        : { purchasePrice: marketPrice ?? 0, quantity: 1 };
      if (enteredPrice == null) return false;
      purchasePrice = enteredPrice.purchasePrice;
      quantity = enteredPrice.quantity;
    }

    return runMutation("single", card.id, async () => {
      try {
        const response = await addPortfolioCard(
          card.id,
          authUser.uid,
          purchasePrice,
          quantity,
          card.set?.name,
        );
        if (
          !upsertPortfolioReference(response.entry, {
            ...card,
            ...response.entry,
            type: "single",
          })
        )
          return false;
        showNotification(
          response.created ? "Added to portfolio" : "Already in portfolio",
        );
        return true;
      } catch (error) {
        logClientError("Failed to save card", error);
        showNotification(
          "We couldn’t save this card. Please try again.",
          "error",
        );
        return false;
      }
    });
  };

  const removePokemonFromPortfolio = async (
    cardId: string,
    requireConfirmation = true,
  ) => {
    if (!authUser) return false;

    return runMutation("single", cardId, async () => {
      if (requireConfirmation) {
        const confirmed = window.confirm(
          "Remove this card from your collection?",
        );
        if (!confirmed) return false;
      }

      try {
        await removePortfolioCard(cardId, authUser.uid);
        if (!removePortfolioReference("single", cardId)) return false;
        showNotification("Removed from portfolio");
        return true;
      } catch (err) {
        logClientError("Failed to remove card", err);
        showNotification(
          "We couldn’t remove this card. Please try again.",
          "error",
        );
        return false;
      }
    });
  };

  const updatePokemonQuantity = async (cardId: string, quantity: number) => {
    if (!authUser || quantity < 1) return false;

    return runMutation("single", cardId, async () => {
      try {
        const entry = await updatePortfolioCardQuantity(
          cardId,
          quantity,
          authUser.uid,
        );
        if (!upsertPortfolioReference(entry)) return false;
        showNotification("Portfolio updated");
        return true;
      } catch (error) {
        logClientError("Failed to update card quantity", error);
        showNotification(
          "We couldn’t update the card quantity. Please try again.",
          "error",
        );
        return false;
      }
    });
  };

  const updatePokemonPurchasePrice = async (
    cardId: string,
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

    return runMutation("single", cardId, async () => {
      try {
        const entry = await updatePortfolioCardDetails(
          cardId,
          purchasePrice,
          quantity,
          authUser.uid,
        );
        if (!upsertPortfolioReference(entry)) return false;
        showNotification("Portfolio updated");
        return true;
      } catch (error) {
        logClientError("Failed to update card", error);
        showNotification(
          "We couldn’t update this card. Please try again.",
          "error",
        );
        return false;
      }
    });
  };

  return {
    savePokemonToPortfolio,
    removePokemonFromPortfolio,
    updatePokemonQuantity,
    updatePokemonPurchasePrice,
  };
}
