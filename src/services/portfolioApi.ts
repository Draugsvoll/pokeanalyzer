import type {
  AddPortfolioItemResponse,
  HydratedPortfolioResponse,
  PortfolioItemType,
  PortfolioReference,
  PortfolioReferencesResponse,
} from "../types/portfolio";
import { savedListRequest } from "./savedListApi";
import { runWithRequestTimeout } from "../utils/requestTimeout";

export function getDemoPortfolio(
  list: "collection" | "watchlist",
  signal?: AbortSignal,
) {
  return runWithRequestTimeout(
    async (requestSignal) => {
      const apiUrl = import.meta.env.VITE_API_URL ?? "http://localhost:3001";
      const response = await fetch(
        `${apiUrl}/api/portfolio/demo?list=${list}`,
        {
          signal: requestSignal,
        },
      );
      if (!response.ok) throw new Error("Failed to load demo portfolio");
      return response.json() as Promise<HydratedPortfolioResponse>;
    },
    { signal },
  );
}

function portfolioRequest<T>(
  path: string,
  uid: string,
  init: RequestInit = {},
) {
  return savedListRequest<T>("portfolio", path, uid, init);
}

export function getPortfolioReferences(expectedUid: string) {
  return portfolioRequest<PortfolioReferencesResponse>("/assets", expectedUid);
}

export function getHydratedPortfolio(
  expectedUid: string,
  signal?: AbortSignal,
) {
  return runWithRequestTimeout(
    (requestSignal) =>
      portfolioRequest<HydratedPortfolioResponse>(
        "/assets/hydrated",
        expectedUid,
        { signal: requestSignal },
      ),
    { signal },
  );
}

export function addPortfolioItem(
  type: PortfolioItemType,
  id: string,
  expectedUid: string,
  purchasePrice?: number,
  quantity?: number,
  setName?: string,
) {
  return portfolioRequest<AddPortfolioItemResponse>("/assets", expectedUid, {
    method: "POST",
    body: JSON.stringify({
      id,
      type,
      purchasePrice,
      quantity,
      ...(setName && { setName }),
    }),
  });
}

export function removePortfolioItem(
  type: PortfolioItemType,
  id: string,
  expectedUid: string,
) {
  return portfolioRequest<void>(
    `/assets/${type}/${encodeURIComponent(id)}`,
    expectedUid,
    { method: "DELETE" },
  );
}

export function updatePortfolioItemQuantity(
  type: PortfolioItemType,
  id: string,
  quantity: number,
  expectedUid: string,
) {
  return portfolioRequest<PortfolioReference>(
    `/assets/${type}/${encodeURIComponent(id)}/quantity`,
    expectedUid,
    {
      method: "PATCH",
      body: JSON.stringify({ quantity }),
    },
  );
}

export function updatePortfolioItemPurchasePrice(
  type: PortfolioItemType,
  id: string,
  purchasePrice: number,
  expectedUid: string,
) {
  return portfolioRequest<PortfolioReference>(
    `/assets/${type}/${encodeURIComponent(id)}/purchase-price`,
    expectedUid,
    {
      method: "PATCH",
      body: JSON.stringify({ purchasePrice }),
    },
  );
}

export function updatePortfolioItemDetails(
  type: PortfolioItemType,
  id: string,
  purchasePrice: number,
  quantity: number,
  expectedUid: string,
) {
  return portfolioRequest<PortfolioReference>(
    `/assets/${type}/${encodeURIComponent(id)}`,
    expectedUid,
    {
      method: "PATCH",
      body: JSON.stringify({ purchasePrice, quantity }),
    },
  );
}

export function addPortfolioCard(
  cardId: string,
  expectedUid: string,
  purchasePrice?: number,
  quantity?: number,
  setName?: string,
) {
  return addPortfolioItem(
    "single",
    cardId,
    expectedUid,
    purchasePrice,
    quantity,
    setName,
  );
}

export function removePortfolioCard(cardId: string, expectedUid: string) {
  return removePortfolioItem("single", cardId, expectedUid);
}

export function updatePortfolioCardQuantity(
  cardId: string,
  quantity: number,
  expectedUid: string,
) {
  return updatePortfolioItemQuantity("single", cardId, quantity, expectedUid);
}

export function updatePortfolioCardPurchasePrice(
  cardId: string,
  purchasePrice: number,
  expectedUid: string,
) {
  return updatePortfolioItemPurchasePrice(
    "single",
    cardId,
    purchasePrice,
    expectedUid,
  );
}

export function updatePortfolioCardDetails(
  cardId: string,
  purchasePrice: number,
  quantity: number,
  expectedUid: string,
) {
  return updatePortfolioItemDetails(
    "single",
    cardId,
    purchasePrice,
    quantity,
    expectedUid,
  );
}
