import assert from "node:assert/strict";
import test from "node:test";
import {
  fetchSealedTcgOffers,
  fetchSealedTcgSales,
} from "./sealedTcgCompsApi.js";

const productId = 123;
const config = {
  key: "test",
  salesUrl: "https://example.com/v1/tcgplayer/sold",
  listingsUrl: "https://example.com/v1/tcgplayer/listings",
};

test("sealed TCG filters seller-photo sales but keeps and maps listing photos", async (t) => {
  const catalogImage =
    "https://tcgplayer-cdn.tcgplayer.com/product/123_in_200x200.jpg";
  const sellerImage = "https://seller-images.example/listing.jpg";
  t.mock.method(globalThis, "fetch", async (input: URL) => {
    const isSale = new URL(String(input)).pathname.endsWith("/sold");
    return Response.json({
      product: { productId, sealed: true },
      items: isSale
        ? [
            {
              price: 25,
              shipping: 2,
              condition: "Unopened",
              language: "English",
              quantity: 1,
              variant: "Normal",
              soldAt: "2026-10-01T12:00:00Z",
              hasPhotos: false,
              imageUrl: catalogImage,
            },
            {
              price: 24,
              shipping: 2,
              condition: "Unopened",
              language: "English",
              quantity: 1,
              variant: "Normal",
              soldAt: "2026-10-01T12:00:00Z",
              hasPhotos: true,
              imageUrl: sellerImage,
            },
          ]
        : [
            {
              price: 30,
              shipping: 3,
              condition: "Unopened",
              language: "English",
              quantity: 1,
              variant: "Normal",
              hasPhotos: true,
              imageUrl: sellerImage,
              sellerName: "Seller",
              sellerRating: 99,
              verifiedSeller: true,
              directSeller: false,
              goldSeller: false,
              sellerSales: 12,
              sellerLocation: "US",
            },
          ],
    });
  });

  const sales = await fetchSealedTcgSales(
    productId,
    new AbortController().signal,
    config,
  );
  const offers = await fetchSealedTcgOffers(
    productId,
    new AbortController().signal,
    config,
  );

  assert.equal(sales.length, 1);
  assert.equal(sales[0].condition, "Unopened");
  assert.equal(sales[0].imageUrl, catalogImage);
  assert.equal(offers.offers.length, 1);
  assert.equal(offers.offers[0].condition, "Unopened");
  assert.equal(offers.offers[0].imageUrl, sellerImage);
});
