import { Router } from "express";
import rateLimit from "express-rate-limit";
import type {
  EbayListings,
  EbayListingType,
  EbaySearchEvent,
} from "../../shared/ebaySearch.js";
import { isEbayListings } from "../../shared/ebaySearch.js";
import {
  isSealedEbayMode,
  isSealedTcgSnapshot,
  type SealedEbayMode,
  type SealedEbayListingsResponse,
  type SealedTcgSnapshot,
} from "../../shared/sealedMarketplace.js";
import type {
  MarketplaceSearchEvent,
  MarketplaceSide,
} from "../../shared/marketplaceSearch.js";
import { CompSniperRateLimitError } from "../services/compsniperErrors.js";
import {
  fetchSealedEbayComps,
  sealedEbayCacheKey,
} from "../services/sealedEbayCompsApi.js";
import {
  fetchSealedTcgOffers,
  fetchSealedTcgSales,
} from "../services/sealedTcgCompsApi.js";
import { EbayCreditError, runEbayFeature } from "../ebay/creditService.js";
import { getAuthenticatedUid, requireVerifiedUser } from "../security/auth.js";
import { logError } from "../security/logging.js";
import {
  getRequestAbortSignal,
  isRequestAbort,
} from "../security/requestAbort.js";
import {
  getCachedSealedEbayResponse,
  getCachedSealedTcgSnapshot,
  getSealedMarketplaceContext,
  isCompleteSealedEbayResponse,
  saveSealedEbayResponse,
  saveSealedTcgSnapshot,
} from "./store.js";

const sealedEbayLimiter = rateLimit({
  windowMs: 60_000,
  max: 5,
  keyGenerator: (_req, res) => getAuthenticatedUid(res),
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: "Too many sealed eBay requests. Please wait and try again.",
  },
});

const sealedTcgLimiter = rateLimit({
  windowMs: 60_000,
  max: 5,
  keyGenerator: (_req, res) => getAuthenticatedUid(res),
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: "Too many sealed TCGplayer requests. Please wait and try again.",
  },
});

type SealedEbayDependencies = {
  getContext: typeof getSealedMarketplaceContext;
  fetch: typeof fetchSealedEbayComps;
  save: typeof saveSealedEbayResponse;
  runFeature: typeof runEbayFeature;
};

const sealedEbayDependencies: SealedEbayDependencies = {
  getContext: getSealedMarketplaceContext,
  fetch: fetchSealedEbayComps,
  save: saveSealedEbayResponse,
  runFeature: runEbayFeature,
};

function listingFailureMessage(side: EbayListingType) {
  return `We couldn't load sealed eBay ${side === "sold" ? "sales" : "listings"}. Please try again.`;
}

export async function requestSealedEbayListings(
  uid: string,
  sealedProductId: unknown,
  mode: unknown,
  signal: AbortSignal,
  dependencies = sealedEbayDependencies,
  emit?: (event: EbaySearchEvent) => void,
) {
  if (!isSealedEbayMode(mode)) {
    throw new EbayCreditError("A valid sealed eBay mode is required", 400);
  }
  const id = typeof sealedProductId === "string" ? sealedProductId.trim() : "";
  if (!id || id.length > 100) {
    throw new EbayCreditError("A valid sealedProductId is required", 400);
  }
  const loadedContext = await dependencies.getContext(id);
  if (!loadedContext)
    throw new EbayCreditError("Sealed product not found", 404);
  if (!loadedContext.name)
    throw new EbayCreditError("Sealed product not found", 404);
  const context = loadedContext;
  const cacheKey = sealedEbayCacheKey(context, mode);
  const cached = getCachedSealedEbayResponse(
    context.savedResponses,
    cacheKey,
    mode,
  );
  let succeeded = false;

  function publish(side: EbayListingType, data: unknown): EbayListings {
    signal.throwIfAborted();
    if (!isEbayListings(data)) {
      throw new EbayCreditError("eBay returned invalid sealed results", 502);
    }
    succeeded = true;
    emit?.({ type: "result", side, data });
    return data;
  }

  const result = await dependencies.runFeature(
    uid,
    async () => {
      if (cached) {
        return {
          ...cached,
          sold: publish("sold", cached.sold),
          active: publish("active", cached.active),
        };
      }

      async function fetchSide(side: EbayListingType) {
        try {
          const data = await dependencies.fetch(
            context,
            mode as SealedEbayMode,
            side,
            signal,
          );
          return publish(side, data);
        } catch (error) {
          if (!signal.aborted) {
            emit?.({
              type: "failure",
              side,
              message: listingFailureMessage(side),
              ...(error instanceof CompSniperRateLimitError
                ? { rateLimited: true }
                : {}),
            });
          }
          throw error;
        }
      }

      const [soldResult, activeResult] = await Promise.allSettled([
        fetchSide("sold"),
        fetchSide("active"),
      ]);
      signal.throwIfAborted();
      if (
        soldResult.status === "rejected" &&
        activeResult.status === "rejected"
      ) {
        throw soldResult.reason;
      }

      const response: SealedEbayListingsResponse = {
        sold: soldResult.status === "fulfilled" ? soldResult.value : null,
        active: activeResult.status === "fulfilled" ? activeResult.value : null,
        request_query: cacheKey,
      };
      if (isCompleteSealedEbayResponse(response)) {
        try {
          return (
            (await dependencies.save(id, mode as SealedEbayMode, response)) ??
            response
          );
        } catch (error) {
          logError("Failed to cache sealed eBay results", error);
        }
      }
      return response;
    },
    signal,
    {
      hasSucceeded: () => succeeded,
      onReserved: (credits) => emit?.({ type: "started", credits }),
    },
  );
  return { ...result, fromDatabase: Boolean(cached) };
}

type SealedTcgDependencies = {
  getContext: typeof getSealedMarketplaceContext;
  getCached: typeof getCachedSealedTcgSnapshot;
  fetchSales: typeof fetchSealedTcgSales;
  fetchOffers: typeof fetchSealedTcgOffers;
  save: typeof saveSealedTcgSnapshot;
  runFeature: typeof runEbayFeature;
};

const sealedTcgDependencies: SealedTcgDependencies = {
  getContext: getSealedMarketplaceContext,
  getCached: getCachedSealedTcgSnapshot,
  fetchSales: fetchSealedTcgSales,
  fetchOffers: fetchSealedTcgOffers,
  save: saveSealedTcgSnapshot,
  runFeature: runEbayFeature,
};

function tcgSideFailureMessage(side: MarketplaceSide) {
  return `We couldn't load TCGplayer sealed ${side === "sold" ? "sales" : "listings"}. Please try again.`;
}

export async function requestSealedTcgListings(
  uid: string,
  input: { sealedProductId?: unknown },
  signal: AbortSignal,
  dependencies = sealedTcgDependencies,
  emit?: (event: MarketplaceSearchEvent<SealedTcgSnapshot>) => void,
) {
  const id =
    typeof input.sealedProductId === "string"
      ? input.sealedProductId.trim()
      : "";
  if (!id || id.length > 100) {
    throw new EbayCreditError("A valid sealedProductId is required", 400);
  }
  const context = await dependencies.getContext(id);
  if (!context) throw new EbayCreditError("Sealed product not found", 404);
  if (!context.tcgplayerId) {
    throw new EbayCreditError(
      "This sealed product has no TCGplayer product ID",
      422,
    );
  }

  const productId = context.tcgplayerId;
  const cached = dependencies.getCached(context.savedResponses, productId);
  const base = { productId, fetchedAt: new Date().toISOString() };
  let succeeded = false;

  function publish(side: MarketplaceSide, data: SealedTcgSnapshot) {
    signal.throwIfAborted();
    if (!isSealedTcgSnapshot(data)) {
      throw new EbayCreditError(
        "TCGplayer returned invalid sealed results",
        502,
      );
    }
    succeeded = true;
    emit?.({ type: "result", side, data });
  }

  const result = await dependencies.runFeature(
    uid,
    async () => {
      if (cached) {
        publish("sold", { ...cached, offers: null });
        publish("active", { ...cached, sales: null });
        return cached;
      }

      async function fetchSide(side: MarketplaceSide) {
        try {
          const snapshot: SealedTcgSnapshot =
            side === "sold"
              ? {
                  ...base,
                  sales: await dependencies.fetchSales(productId, signal),
                  offers: null,
                  offersMatched: false,
                }
              : {
                  ...base,
                  sales: null,
                  ...(await dependencies.fetchOffers(productId, signal)),
                };
          publish(side, snapshot);
          return snapshot;
        } catch (error) {
          if (!signal.aborted) {
            emit?.({
              type: "failure",
              side,
              message: tcgSideFailureMessage(side),
              ...(error instanceof CompSniperRateLimitError
                ? { rateLimited: true }
                : {}),
            });
          }
          throw error;
        }
      }

      const [sales, offers] = await Promise.allSettled([
        fetchSide("sold"),
        fetchSide("active"),
      ]);
      signal.throwIfAborted();
      if (sales.status === "rejected" && offers.status === "rejected") {
        throw sales.reason;
      }
      const snapshot: SealedTcgSnapshot = {
        ...base,
        sales: sales.status === "fulfilled" ? sales.value.sales : null,
        offers: offers.status === "fulfilled" ? offers.value.offers : null,
        offersMatched:
          offers.status === "fulfilled" && offers.value.offersMatched,
      };
      if (snapshot.sales !== null && snapshot.offers !== null) {
        try {
          await dependencies.save(id, snapshot);
        } catch (error) {
          logError("Failed to cache TCG sealed results", error);
        }
      }
      return snapshot;
    },
    signal,
    {
      hasSucceeded: () => succeeded,
      onReserved: (credits) => emit?.({ type: "started", credits }),
    },
  );
  return { ...result, fromDatabase: Boolean(cached) };
}

function streamEvent<T>(res: import("express").Response, event: T) {
  if (res.destroyed || res.writableEnded) return;
  if (!res.headersSent) {
    res.setHeader("Content-Type", "application/x-ndjson; charset=utf-8");
    res.setHeader("X-Accel-Buffering", "no");
    res.flushHeaders();
  }
  res.write(`${JSON.stringify(event)}\n`);
}

export function createSealedMarketplaceRouter() {
  const router = Router();
  router.use((_req, res, next) => {
    res.setHeader("Cache-Control", "no-store, no-transform");
    next();
  });
  router.use(requireVerifiedUser);

  router.get("/ebay", sealedEbayLimiter, async (req, res) => {
    const signal = getRequestAbortSignal(res);
    const streaming = req.query.stream === "1";
    const emit = (event: EbaySearchEvent) => {
      if (!signal.aborted) streamEvent(res, event);
    };
    try {
      const result = await requestSealedEbayListings(
        getAuthenticatedUid(res),
        req.query.sealedProductId,
        req.query.mode ?? "new",
        signal,
        undefined,
        streaming ? emit : undefined,
      );
      if (!signal.aborted) {
        if (streaming) {
          emit({ type: "complete", credits: result.credits });
          res.end();
        } else res.json(result);
      }
    } catch (error) {
      if (isRequestAbort(error, signal)) return;
      logError("Sealed eBay request failed", error);
      const isCreditError = error instanceof EbayCreditError;
      if (res.headersSent) {
        emit({
          type: "error",
          message:
            "We couldn't complete the sealed eBay search. Please try again.",
        });
        res.end();
        return;
      }
      res.status(isCreditError ? error.statusCode : 502).json({
        error: isCreditError
          ? error.message
          : "Failed to fetch sealed eBay listings",
      });
    }
  });

  router.post("/tcg", sealedTcgLimiter, async (req, res) => {
    const signal = getRequestAbortSignal(res);
    const streaming = req.query.stream === "1";
    const emit = (event: MarketplaceSearchEvent<SealedTcgSnapshot>) => {
      if (!signal.aborted) streamEvent(res, event);
    };
    try {
      const result = await requestSealedTcgListings(
        getAuthenticatedUid(res),
        req.body ?? {},
        signal,
        undefined,
        streaming ? emit : undefined,
      );
      if (!signal.aborted) {
        if (streaming) {
          emit({ type: "complete", credits: result.credits });
          res.end();
        } else res.json(result);
      }
    } catch (error) {
      if (isRequestAbort(error, signal)) return;
      logError("Sealed TCGplayer request failed", error);
      if (res.headersSent) {
        emit({
          type: "error",
          message:
            "We couldn't complete the sealed TCGplayer search. Please try again.",
        });
        res.end();
        return;
      }
      const isCreditError = error instanceof EbayCreditError;
      res.status(isCreditError ? error.statusCode : 502).json({
        error: isCreditError
          ? error.message
          : "We couldn't load TCGplayer sealed results.",
      });
    }
  });

  return router;
}

export default createSealedMarketplaceRouter();
