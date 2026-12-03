import { useEffect, useState } from "react";
import { isAbortError } from "../../hooks/useAbortableRequest";
import { sealedCategoryProducts } from "../../services/marketCategoriesApi";
import type { PokeTraceSealedCatalogProduct } from "../../../shared/pokeTraceSealed";
import { logClientError } from "../../utils/logClientError";
import { GridView } from "../gridView/GridView";
import { SealedProductView } from "../sealedProductView/SealedProductView";

export function SealedMostSoldGrid({
  categoryId = "sealed-most-sold",
  title = "TCG high volume this week",
}: {
  categoryId?: string;
  title?: string;
}) {
  const comparisonPeriod = categoryId.includes("-1d-")
    ? "1d"
    : categoryId.includes("-30d-")
      ? "30d"
      : "7d";
  const [state, setState] = useState<{
    items: PokeTraceSealedCatalogProduct[];
    loading: boolean;
    error: boolean;
    insufficient: boolean;
  }>({ items: [], loading: true, error: false, insufficient: false });
  useEffect(() => {
    const controller = new AbortController();
    void sealedCategoryProducts(categoryId, controller.signal)
      .then((result) => {
        if (!controller.signal.aborted)
          setState({
            items: result.items,
            loading: false,
            error: false,
            insufficient: result.status === "insufficient_history",
          });
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted || isAbortError(error)) return;
        logClientError("Failed to load sealed most-sold products", error);
        setState({
          items: [],
          loading: false,
          error: true,
          insufficient: false,
        });
      });
    return () => controller.abort();
  }, [categoryId]);
  return (
    <section className="card-category-grid ui-render-fade">
      <GridView minimized title={title} subtitle="">
        {state.loading ? (
          <div
            aria-label="Loading sealed products"
            className="card-category-grid__state"
            data-grid-full-width
            role="status"
          >
            <span aria-hidden="true" className="app-loading-spinner" />
          </div>
        ) : state.error ? (
          <div
            className="card-category-grid__state card-category-grid__state--error"
            data-grid-full-width
            role="alert"
          >
            <p>Most-sold sealed products are temporarily unavailable.</p>
          </div>
        ) : state.insufficient ? (
          <p className="card-category-grid__state" data-grid-full-width>
            This ranking is temporarily unavailable. Please check back later.
          </p>
        ) : state.items.length ? (
          state.items.map((product) => (
            <SealedProductView
              key={product.id}
              product={product}
              comparisonPeriod={comparisonPeriod}
            />
          ))
        ) : (
          <p className="card-category-grid__state" data-grid-full-width>
            No sealed products currently meet the sales trend criteria.
          </p>
        )}
      </GridView>
    </section>
  );
}
