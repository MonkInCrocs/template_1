#!/usr/bin/env node
/**
 * Build-time auto-translator for rates.json.
 *
 * Default (NO API KEY needed — uses MyMemory public API):
 *   node translate-rates.mjs
 *
 * Optional Google Cloud Translation API v2:
 *   GOOGLE_TRANSLATE_API_KEY="YOUR_KEY" node translate-rates.mjs
 *
 * Outputs rates.translated.json (leaves rates.json English-only).
 * Only translates new or changed item names (cached by uid + English name).
 */
import fs from "node:fs";
import path from "node:path";

const DIR = path.dirname(new URL(import.meta.url).pathname);
const SOURCE_PATH = path.join(DIR, "rates.json");
const OUTPUT_PATH = path.join(DIR, "rates.translated.json");
const TARGET_LANGS = ["mr", "hi"];

const source = JSON.parse(fs.readFileSync(SOURCE_PATH, "utf8"));
const cfg = source.translation || {};
const googleKey = process.env.GOOGLE_TRANSLATE_API_KEY || (cfg.apiKey || "").trim();
const useGoogle = Boolean(googleKey) && cfg.provider === "google-translate-v2";
const email = (cfg.email || "").trim();

let existingMap = new Map();
if (fs.existsSync(OUTPUT_PATH)) {
  try {
    const prev = JSON.parse(fs.readFileSync(OUTPUT_PATH, "utf8"));
    for (const item of prev.items || []) {
      existingMap.set(item.uid, item);
    }
  } catch {
    existingMap = new Map();
  }
}

async function translateWithMyMemory(text, target) {
  const params = new URLSearchParams({
    q: text,
    langpair: `en|${target}`
  });
  if (email) params.set("de", email);
  const res = await fetch(`https://api.mymemory.translated.net/get?${params.toString()}`);
  if (!res.ok) {
    throw new Error(`MyMemory HTTP error (${res.status})`);
  }
  const json = await res.json();
  if (json.quotaFinished) {
    throw new Error("MyMemory daily free quota reached. Try again tomorrow or add an email in rates.json.");
  }
  const translated = json.responseData?.translatedText;
  if (!translated || json.responseStatus !== 200) {
    throw new Error(`MyMemory error (${json.responseStatus}): ${json.responseDetails || "Unknown error"}`);
  }
  return translated;
}

async function translateBatchWithGoogle(texts, target) {
  const endpoint =
    cfg.endpoint || "https://translation.googleapis.com/language/translate/v2";
  const url = `${endpoint}?key=${encodeURIComponent(googleKey)}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      q: texts,
      source: "en",
      target,
      format: "text"
    })
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Google Translate API error (${res.status}): ${body}`);
  }
  const json = await res.json();
  return (json.data?.translations || []).map((t) => t.translatedText);
}

const pending = [];
const outputItems = source.items.map((item) => {
  const prev = existingMap.get(item.uid);
  const unchanged = prev && prev.name === item.name && prev.mr && prev.hi;
  if (unchanged) {
    return {
      uid: item.uid,
      name: item.name,
      mr: prev.mr,
      hi: prev.hi,
      fee: item.fee
    };
  }
  const entry = {
    uid: item.uid,
    name: item.name,
    mr: "",
    hi: "",
    fee: item.fee
  };
  pending.push(entry);
  return entry;
});

if (pending.length) {
  if (useGoogle) {
    console.log(`Translating ${pending.length} item(s) via Google Cloud Translation v2...`);
    const names = pending.map((p) => p.name);
    for (const lang of TARGET_LANGS) {
      const translated = await translateBatchWithGoogle(names, lang);
      pending.forEach((entry, idx) => {
        entry[lang] = translated[idx] || entry.name;
      });
    }
  } else {
    console.log(`Translating ${pending.length} item(s) via MyMemory (no API key)...`);
    for (const entry of pending) {
      for (const lang of TARGET_LANGS) {
        entry[lang] = await translateWithMyMemory(entry.name, lang);
      }
    }
  }
}

const output = {
  currency: source.currency || "INR",
  symbol: source.symbol || "₹",
  effectiveFrom: source.effectiveFrom,
  lastUpdated: source.lastUpdated,
  provider: useGoogle ? "google-translate-v2" : "mymemory",
  generatedAt: new Date().toISOString(),
  items: outputItems
};

fs.writeFileSync(OUTPUT_PATH, JSON.stringify(output, null, 2) + "\n", "utf8");
console.log(
  `Wrote ${OUTPUT_PATH} (${outputItems.length} items, ${pending.length} newly translated).`
);
