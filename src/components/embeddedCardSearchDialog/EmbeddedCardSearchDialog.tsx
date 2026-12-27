import { createPortal } from "react-dom";
import type { RefObject } from "react";
import { useModalDialog } from "../../hooks/useModalDialog";
import { CloseButton } from "../closeButton/CloseButton";
import {
  DatabaseSearch,
  type DatabaseSearchInitialSearch,
} from "../databaseSearch/DatabaseSearch";
import type { ProductType } from "../productTypeSwitch/ProductTypeSwitch";
import "./EmbeddedCardSearchDialog.scss";

type EmbeddedCardSearchDialogProps = {
  ariaLabel: string;
  autoSubmitInitialSearch?: boolean;
  initialSearch?: DatabaseSearchInitialSearch;
  initialProductType?: ProductType;
  isOpen: boolean;
  onClose: () => void;
  returnFocusRef?: RefObject<HTMLElement | null>;
};

export function EmbeddedCardSearchDialog({
  ariaLabel,
  autoSubmitInitialSearch = false,
  initialSearch,
  initialProductType = "singles",
  isOpen,
  onClose,
  returnFocusRef,
}: EmbeddedCardSearchDialogProps) {
  const dialogRef = useModalDialog<HTMLDivElement>({
    isOpen,
    onClose,
    returnFocusRef,
  });

  if (!isOpen) return null;

  return createPortal(
    <div
      aria-label={ariaLabel}
      aria-modal="true"
      className="embedded-card-search ui-render-fade"
      onClick={(event) => {
        if (
          !(event.target instanceof Element) ||
          !event.target.closest("[data-result-open]")
        ) {
          return;
        }
        onClose();
      }}
      onMouseDown={(event) => {
        if (event.target !== event.currentTarget) return;
        if (event.clientX >= event.currentTarget.clientWidth) return;
        onClose();
      }}
      ref={dialogRef}
      role="dialog"
      tabIndex={-1}
    >
      <div className="embedded-card-search__sheet">
        <CloseButton
          ariaLabel="Close card search"
          className="embedded-card-search__close"
          onClick={onClose}
        />
        <div className="embedded-card-search__content">
          <h1 className="embedded-card-search__title">Search catalog</h1>
          <DatabaseSearch
            autoFocusName
            autoSubmitInitialSearch={autoSubmitInitialSearch}
            embedded
            initialSearch={initialSearch}
            initialProductType={initialProductType}
            onClose={onClose}
          />
        </div>
      </div>
    </div>,
    document.body,
  );
}
