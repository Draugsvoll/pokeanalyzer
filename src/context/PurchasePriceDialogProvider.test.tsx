import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { useState } from "react";
import { expect, test } from "vitest";
import { PurchasePriceDialogProvider } from "./PurchasePriceDialogProvider";
import { usePurchasePriceDialog } from "./purchasePriceDialogContext";

function DialogOpener({ edit = false }: { edit?: boolean }) {
  const dialog = usePurchasePriceDialog();
  const [result, setResult] = useState<string | null>(null);

  async function openDialog() {
    const response = await dialog?.requestPurchasePrice({
      marketPrice: 12,
      name: "Pikachu",
      ...(edit && {
        initialPurchasePrice: 12,
        initialQuantity: 1,
        title: "Edit purchase",
      }),
    });
    setResult(response ? JSON.stringify(response) : "cancelled");
  }

  return (
    <>
      <button onClick={openDialog} type="button">
        Open purchase dialog
      </button>
      {result && <output>{result}</output>}
    </>
  );
}

function renderDialog(edit = false) {
  render(
    <PurchasePriceDialogProvider>
      <DialogOpener edit={edit} />
    </PurchasePriceDialogProvider>,
  );
  fireEvent.click(screen.getByRole("button", { name: "Open purchase dialog" }));
}

test("accepts a zero purchase price", async () => {
  renderDialog();

  const priceInput = screen.getByRole("spinbutton", {
    name: "Purchase price (USD)",
  });
  fireEvent.change(priceInput, { target: { value: "0" } });

  const submit = screen.getByRole("button", { name: "Add to portfolio" });
  expect(priceInput).toHaveAttribute("aria-invalid", "false");
  expect(submit).toBeEnabled();
  fireEvent.click(submit);

  await waitFor(() =>
    expect(screen.getByRole("status")).toHaveTextContent(
      '{"purchasePrice":0,"quantity":1}',
    ),
  );
});

test("rejects negative purchase prices", () => {
  renderDialog();

  const priceInput = screen.getByRole("spinbutton", {
    name: "Purchase price (USD)",
  });
  fireEvent.change(priceInput, { target: { value: "-1" } });

  expect(priceInput).toHaveAttribute("aria-invalid", "true");
  expect(
    screen.getByRole("button", { name: "Add to portfolio" }),
  ).toBeDisabled();
});

test("adjusts quantity with buttons while keeping direct input available", () => {
  renderDialog();

  const quantityInput = screen.getByRole("spinbutton", { name: "Quantity" });
  const decrease = screen.getByRole("button", { name: "Decrease quantity" });
  const increase = screen.getByRole("button", { name: "Increase quantity" });

  expect(quantityInput).toHaveValue(1);
  expect(decrease).toBeDisabled();
  fireEvent.click(increase);
  expect(quantityInput).toHaveValue(2);
  expect(decrease).toBeEnabled();
  fireEvent.click(decrease);
  expect(quantityInput).toHaveValue(1);

  fireEvent.change(quantityInput, { target: { value: "4" } });
  expect(quantityInput).toHaveValue(4);
});

test("keeps Save changes disabled until an edit value changes", () => {
  renderDialog(true);

  const submit = screen.getByRole("button", { name: "Save changes" });
  const quantityInput = screen.getByRole("spinbutton", { name: "Quantity" });
  expect(submit).toBeDisabled();

  fireEvent.change(quantityInput, { target: { value: "2" } });
  expect(submit).toBeEnabled();

  fireEvent.change(quantityInput, { target: { value: "1" } });
  expect(submit).toBeDisabled();
});
