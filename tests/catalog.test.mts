import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  CATEGORIES,
  filterAndSortProducts,
  getCategoryBySlug,
  getFeaturedProducts,
  getProductBySlug,
  getProductsByCategory,
  getRelatedProducts,
  PRODUCTS,
} from "../src/data/catalog.ts";
import {
  buildWhatsAppUrl,
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PHONE_TEL,
  BUSINESS_WHATSAPP_URL,
  COMPANY_NAME,
  formatGbp,
} from "../src/lib/format.ts";

const ROOT = process.cwd();

function collectFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...collectFiles(full));
    } else if (entry.isFile()) {
      out.push(full);
    }
  }
  return out;
}

test("company branding and contact constants match verified specification", () => {
  assert.equal(COMPANY_NAME, "QORVIQUE DIGITAL LTD");
  assert.equal(BUSINESS_PHONE_DISPLAY, "+44 7308703571");
  assert.equal(BUSINESS_PHONE_TEL, "tel:+447308703571");
  assert.equal(BUSINESS_WHATSAPP_URL, "https://wa.me/447308703571");
  assert.equal(formatGbp(24.99), "£24.99");
  assert.equal(formatGbp(-5), "£0.00");
  assert.match(buildWhatsAppUrl("Hello QORVIQUE"), /^https:\/\/wa\.me\/447308703571\?text=Hello/);
});

test("catalog preserves 7 departments with 5 products each (35 total)", () => {
  assert.equal(CATEGORIES.length, 7);
  assert.equal(PRODUCTS.length, 35);

  const ids = new Set(PRODUCTS.map((p) => p.id));
  const slugs = new Set(PRODUCTS.map((p) => p.slug));
  const skus = new Set(PRODUCTS.map((p) => p.sku));
  assert.equal(ids.size, 35);
  assert.equal(slugs.size, 35);
  assert.equal(skus.size, 35);

  for (const cat of CATEGORIES) {
    assert.ok(getCategoryBySlug(cat.slug));
    const items = getProductsByCategory(cat.slug);
    assert.equal(items.length, 5, `Expected 5 products in ${cat.name}`);
  }

  for (const product of PRODUCTS) {
    assert.ok(product.priceGbp > 0, `Expected positive GBP price for ${product.sku}`);
    assert.ok(getProductBySlug(product.slug));
    assert.equal(getRelatedProducts(product, 3).length, 3);
  }

  assert.equal(getFeaturedProducts().length, 8);
});

test("search, filter and sorting work reliably", () => {
  const kitchen = filterAndSortProducts({ categorySlug: "home-kitchen" });
  assert.equal(kitchen.length, 5);

  const search = filterAndSortProducts({ query: "Solar" });
  assert.equal(search.length, 1);
  assert.equal(search[0].sku, "QVD-GO-004");

  const lowHigh = filterAndSortProducts({ sort: "price-asc" });
  for (let i = 1; i < lowHigh.length; i++) {
    assert.ok(lowHigh[i].priceGbp >= lowHigh[i - 1].priceGbp);
  }

  const highLow = filterAndSortProducts({ sort: "price-desc" });
  for (let i = 1; i < highLow.length; i++) {
    assert.ok(highLow[i].priceGbp <= highLow[i - 1].priceGbp);
  }
});

test("all referenced media files exist cleanly inside public/", () => {
  const required = [
    "/images/hero/hero-showcase.webp",
    "/images/hero/hero-og.jpg",
    "/videos/qorvique-hero-showcase.mp4",
    ...CATEGORIES.map((c) => c.image),
    ...PRODUCTS.map((p) => p.image),
  ];

  for (const rel of required) {
    const diskPath = path.join(ROOT, "public", rel.replace(/^\//, ""));
    assert.ok(fs.existsSync(diskPath), `Missing asset: ${rel}`);
    const stat = fs.statSync(diskPath);
    assert.ok(stat.size > 1000, `Unexpectedly tiny asset: ${rel}`);
  }
});

test("source tree contains zero Alfror references, leaked tokens, or invented details", () => {
  const srcFiles = collectFiles(path.join(ROOT, "src")).filter((f) =>
    /\.(ts|tsx|css|mjs|js)$/.test(f)
  );
  assert.ok(srcFiles.length >= 20);

  for (const file of srcFiles) {
    const text = fs.readFileSync(file, "utf8");
    assert.equal(/alfror/i.test(text), false, `Found Alfror reference in ${file}`);
    assert.equal(/\+44\s*7482/.test(text), false, `Found old reference phone in ${file}`);
    assert.equal(/(ghp_|vcp_)/.test(text), false, `Found token leak in ${file}`);
    assert.equal(/@qorvique/i.test(text), false, `Found unverified company email in ${file}`);
    assert.equal(/\b(lorem ipsum|TBC|TBD)\b/i.test(text), false, `Found placeholder text in ${file}`);
  }
});

test("self-hosted fonts, metadataBase, and custom Qorvique favicon exist", () => {
  const layoutText = fs.readFileSync(path.join(ROOT, "src/app/layout.tsx"), "utf8");
  assert.match(layoutText, /next\/font\/local/);
  assert.match(layoutText, /metadataBase:\s*new URL/);
  assert.ok(fs.existsSync(path.join(ROOT, "src/app/fonts/inter-latin.woff2")));
  assert.ok(fs.existsSync(path.join(ROOT, "src/app/fonts/plus-jakarta-sans-latin.woff2")));

  const ico = fs.readFileSync(path.join(ROOT, "src/app/favicon.ico"));
  assert.equal(ico.readUInt16LE(0), 0);
  assert.equal(ico.readUInt16LE(2), 1);
  assert.notEqual(ico.length, 15086, "favicon.ico must not be the stock Next.js starter icon");
});
