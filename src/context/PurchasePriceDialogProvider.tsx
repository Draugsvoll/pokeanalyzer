import { Minus, Plus } from "lucide-react";
import {
  useCallback,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { formatPokeTraceMoney } from "../../shared/pokeTraceCurrency";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { useModalDialog } from "../hooks/useModalDialog";
import Button from "../components/button/Button";
import { CloseButton } from "../components/closeButton/CloseButton";
import {
  PurchasePriceDialogContext,
  type PurchasePriceDialogResult,
  type PurchasePriceRequest,
} from "./purchasePriceDialogContext";
import "./PurchasePriceDialog.scss";

function getCurrencySymbol(currency: string) {
  try {
    return (
      new Intl.NumberFormat("en-US", {
        currency,
        currencyDisplay: "narrowSymbol",
        style: "currency",
      })
        .formatToParts(0)
        .find((part) => part.type === "currency")?.value ?? currency
    );
  } catch {
    return currency;
  }
}

export function PurchasePriceDialogProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [request, setRequest] = useState<PurchasePriceRequest | null>(null);
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("1");
  const resolver = useRef<
    ((value: PurchasePriceDialogResult | null) => void) | null
  >(null);
  const finish = useCallback((value: PurchasePriceDialogResult | null) => {
    resolver.current?.(value);
    resolver.current = null;
    setRequest(null);
  }, []);
  const close = useCallback(() => finish(null), [finish]);
  const dialogRef = useModalDialog<HTMLFormElement>({
    isOpen: request !== null,
    onClose: close,
  });
  const revealRef = useScrollReveal<HTMLFormElement>();
  const dialogRevealRef = useCallback(
    (element: HTMLFormElement | null) => {
      dialogRef.current = element;
      revealRef(element);
    },
    [dialogRef, revealRef],
  );
  const parsedPrice = Number(price);
  const parsedQuantity = Number(quantity);
  const initialPrice =
    request?.initialPurchasePrice ?? request?.marketPrice ?? null;
  const initialQuantity = request?.initialQuantity ?? 1;
  const isPurchasePriceValid =
    price.trim() !== "" && Number.isFinite(parsedPrice) && parsedPrice >= 0;
  const isQuantityValid =
    Number.isInteger(parsedQuantity) && parsedQuantity >= 1;
  const isUnchangedEdit =
    Boolean(request?.title) &&
    initialPrice != null &&
    parsedPrice === initialPrice &&
    parsedQuantity === initialQuantity;

  const requestPurchasePrice = useCallback((next: PurchasePriceRequest) => {
    if (resolver.current) resolver.current(null);
    const initialPrice = next.initialPurchasePrice ?? next.marketPrice;
    setPrice(initialPrice == null ? "" : initialPrice.toFixed(2));
    setQuantity(String(next.initialQuantity ?? 1));
    setRequest(next);
    return new Promise<PurchasePriceDialogResult | null>((resolve) => {
      resolver.current = resolve;
    });
  }, []);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (isPurchasePriceValid && isQuantityValid) {
      finish({ purchasePrice: parsedPrice, quantity: parsedQuantity });
    }
  };
  const adjustQuantity = (step: -1 | 1) => {
    const current = Number(quantity);
    const base = Number.isSafeInteger(current) && current >= 1 ? current : 0;
    setQuantity(String(Math.max(1, base + step)));
  };
  const currencySymbol = getCurrencySymbol(request?.currency ?? "USD");

  return (
    <PurchasePriceDialogContext.Provider value={{ requestPurchasePrice }}>
      {children}
      {request &&
        createPortal(
          <div
            className="purchase-price-dialog__backdrop"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) finish(null);
            }}
          >
            <form
              aria-labelledby="purchase-price-title"
              aria-modal="true"
              className="purchase-price-dialog ui-scroll-reveal"
              onSubmit={submit}
              ref={dialogRevealRef}
              role="dialog"
            >
              <header className="purchase-price-dialog__header">
                <h2 id="purchase-price-title">
                  {request.title ?? "Add to portfolio"}
                </h2>
                <CloseButton
                  ariaLabel="Close purchase price dialog"
                  className="purchase-price-dialog__close"
                  onClick={close}
                />
              </header>
              <div className="purchase-price-dialog__preview">
                {request.preview ?? (
                  <div className="purchase-price-dialog__fallback-preview">
                    {request.image && <img alt="" src={request.image} />}
                    <strong>{request.name}</strong>
                    <span>
                      {request.marketPrice == null
                        ? "Market price unavailable"
                        : formatPokeTraceMoney(request.marketPrice)}
                    </span>
                  </div>
                )}
              </div>
              <div className="purchase-price-dialog__fields">
                <div
                  className={`purchase-price-dialog__field${isPurchasePriceValid ? "" : " purchase-price-dialog__field--invalid"}`}
                >
                  <label
                    className="app-field-label"
                    htmlFor="purchase-price-input"
                  >
                    Purchase price ({request.currency ?? "USD"})
                  </label>
                  <span className="app-number-input">
                    <span aria-hidden="true">{currencySymbol}</span>
                    <input
                      autoFocus
                      aria-invalid={!isPurchasePriceValid}
                      id="purchase-price-input"
                      min="0"
                      required
                      step="0.01"
                      type="number"
                      value={price}
                      onChange={(event) => setPrice(event.target.value)}
                    />
                  </span>
                </div>
                <div className="purchase-price-dialog__field">
                  <label
                    className="app-field-label"
                    htmlFor="portfolio-quantity-input"
                  >
                    Quantity
                  </label>
                  <div className="purchase-price-dialog__quantity-control">
                    <button
                      aria-label="Decrease quantity"
                      className="purchase-price-dialog__quantity-button"
                      disabled={parsedQuantity <= 1 && isQuantityValid}
                      onClick={() => adjustQuantity(-1)}
                      type="button"
                    >
                      <Minus aria-hidden="true" />
                    </button>
                    <span className="app-number-input">
                      <input
                        id="portfolio-quantity-input"
                        min="1"
                        required
                        step="1"
                        type="number"
                        value={quantity}
                        onChange={(event) => setQuantity(event.target.value)}
                      />
                    </span>
                    <button
                      aria-label="Increase quantity"
                      className="purchase-price-dialog__quantity-button"
                      disabled={
                        isQuantityValid &&
                        parsedQuantity >= Number.MAX_SAFE_INTEGER
                      }
                      onClick={() => adjustQuantity(1)}
                      type="button"
                    >
                      <Plus aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
              <div className="purchase-price-dialog__actions">
                <Button
                  disabled={
                    !isPurchasePriceValid || !isQuantityValid || isUnchangedEdit
                  }
                  size="large"
                  type="submit"
                >
                  {request.title ? "Save changes" : "Add to portfolio"}
                </Button>
              </div>
            </form>
          </div>,
          document.body,
        )}
    </PurchasePriceDialogContext.Provider>
  );
}
