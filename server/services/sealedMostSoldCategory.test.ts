import assert from "node:assert/strict";
import test from "node:test";
import { createClient } from "@libsql/client";
import {
  findSealedMostSold,
  findSealedPriceMovers,
} from "./sealedMostSoldCategory.js";

async function createDatabase() {
  const database = createClient({ url: "file::memory:" });
  await database.batch(
    [
      `CREATE TABLE poketrace_sealed_products (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        set_name TEXT,
        product_family TEXT NOT NULL,
        variant TEXT,
        image_url TEXT,
        raw_json TEXT
      )`,
      `CREATE TABLE poketrace_sealed_tcg_market_prices (
        product_id TEXT NOT NULL,
        recorded_at TEXT NOT NULL,
        market_price REAL NOT NULL,
        currency TEXT,
        PRIMARY KEY (product_id, recorded_at)
      )`,
      `CREATE TABLE poketrace_sealed_market_snapshots (
        product_id TEXT NOT NULL,
        recorded_at TEXT NOT NULL,
        tcg TEXT,
        ebay TEXT,
        currency TEXT,
        PRIMARY KEY (product_id, recorded_at)
      )`,
    ],
    "write",
  );
  return database;
}

function daysBefore(date: string, days: number) {
  const value = new Date(`${date}T00:00:00.000Z`);
  value.setUTCDate(value.getUTCDate() - days);
  return value.toISOString().slice(0, 10);
}

test("sealed price movers apply shared price and volume qualifications", async () => {
  const database = await createDatabase();
  try {
    const currentDate = new Date().toISOString().slice(0, 10);
    const previousDate = daysBefore(currentDate, 7);
    const products = [
      {
        id: "qualified",
        currentPrice: 30,
        previousPrice: 25,
        currentSales: 104,
        previousSales: 100,
      },
      {
        id: "previous-price-too-low",
        currentPrice: 30,
        previousPrice: 19,
        currentSales: 150,
        previousSales: 140,
      },
      {
        id: "low-sales-count",
        currentPrice: 30,
        previousPrice: 25,
        currentSales: 99,
        previousSales: 90,
      },
      {
        id: "low-sales-increase",
        currentPrice: 30,
        previousPrice: 25,
        currentSales: 103,
        previousSales: 100,
      },
      {
        id: "zero-previous-price",
        currentPrice: 30,
        previousPrice: 0,
        currentSales: 150,
        previousSales: 140,
      },
    ];

    for (const product of products) {
      await database.execute({
        sql: `INSERT INTO poketrace_sealed_products
          (id, name, product_family) VALUES (?, ?, 'Booster Box')`,
        args: [product.id, product.id],
      });
      for (const [recordedAt, price, sales] of [
        [previousDate, product.previousPrice, product.previousSales],
        [currentDate, product.currentPrice, product.currentSales],
      ] as const) {
        await database.execute({
          sql: `INSERT INTO poketrace_sealed_tcg_market_prices
            (product_id, recorded_at, market_price, currency)
            VALUES (?, ?, ?, 'USD')`,
          args: [product.id, recordedAt, price],
        });
        await database.execute({
          sql: `INSERT INTO poketrace_sealed_market_snapshots
            (product_id, recorded_at, tcg)
            VALUES (?, ?, ?)`,
          args: [
            product.id,
            recordedAt,
            JSON.stringify({ UNOPENED: { saleCount: sales } }),
          ],
        });
      }
    }

    const result = await findSealedPriceMovers(database, "gainers", 7);

    assert.equal(result.status, "ready");
    assert.deepEqual(
      result.items.map(({ cardId }) => cardId),
      ["qualified"],
    );
    assert.equal(result.items[0]?.saleCount, 104);
    assert.equal(result.parameters.minimumSaleCount, 100);
    assert.equal(result.parameters.minimumSalesIncrease, 4);
  } finally {
    database.close();
  }
});

test("sealed Most Sold requires recent snapshots", async () => {
  const database = await createDatabase();
  try {
    const staleDate = daysBefore(new Date().toISOString().slice(0, 10), 11);
    await database.execute({
      sql: `INSERT INTO poketrace_sealed_market_snapshots
        (product_id, recorded_at, tcg) VALUES ('product', ?, '{}')`,
      args: [staleDate],
    });

    const result = await findSealedMostSold(database);

    assert.equal(result.status, "insufficient_history");
    assert.deepEqual(result.items, []);
  } finally {
    database.close();
  }
});

test("eBay sealed Most Sold ranks by eBay sales and uses TCG prices", async () => {
  const database = await createDatabase();
  try {
    const currentDate = new Date().toISOString().slice(0, 10);
    const snapshots = [
      {
        date: currentDate,
        tcg: { avg: 40, saleCount: 120 },
        ebay: { avg: 80, saleCount: 130 },
      },
      {
        date: daysBefore(currentDate, 1),
        tcg: { avg: 38, saleCount: 110 },
        ebay: { avg: 78, saleCount: 120 },
      },
      {
        date: daysBefore(currentDate, 2),
        tcg: { avg: 36, saleCount: 100 },
        ebay: { avg: 75, saleCount: 110 },
      },
      {
        date: daysBefore(currentDate, 7),
        tcg: { avg: 32, saleCount: 80 },
        ebay: { avg: 64, saleCount: 90 },
      },
    ];

    await database.execute({
      sql: `INSERT INTO poketrace_sealed_products
        (id, name, product_family) VALUES ('product', 'Booster Box', 'Booster Box')`,
    });
    for (const snapshot of snapshots) {
      await database.execute({
        sql: `INSERT INTO poketrace_sealed_market_snapshots
          (product_id, recorded_at, tcg, ebay, currency)
          VALUES (?, ?, ?, ?, 'USD')`,
        args: [
          "product",
          snapshot.date,
          JSON.stringify({ UNOPENED: snapshot.tcg }),
          JSON.stringify({ UNOPENED: snapshot.ebay }),
        ],
      });
    }

    const tcgResult = await findSealedMostSold(database, "tcg");
    const ebayResult = await findSealedMostSold(database, "ebay");

    assert.equal(tcgResult.status, "ready");
    assert.equal(tcgResult.items[0]?.currentPrice, 40);
    assert.equal(tcgResult.items[0]?.previousPrice, 32);
    assert.equal(ebayResult.status, "ready");
    assert.equal(ebayResult.items[0]?.currentPrice, 40);
    assert.equal(ebayResult.items[0]?.previousPrice, 32);
    assert.equal(ebayResult.items[0]?.saleCount, 130);
    assert.equal(ebayResult.parameters.source, "Ebay");
  } finally {
    database.close();
  }
});
