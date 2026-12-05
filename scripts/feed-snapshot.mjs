// Refresh src/lib/feed-snapshot.json, the copy of the Writing page feed that shows when
// Substack or X does not answer. Run: node scripts/feed-snapshot.mjs
// A source that fails keeps its entries from the existing snapshot.
import { readFileSync, writeFileSync } from "node:fs";
import { parseSubstack, parseX, SUBSTACK_USER_ID, X_HANDLE, MAX_ITEMS, UA } from "../src/lib/feed-parse.ts";

const file = new URL("../src/lib/feed-snapshot.json", import.meta.url);
let old = [];
try { old = JSON.parse(readFileSync(file, "utf8")); } catch {}

async function load(name, url, parse) {
  try {
    const res = await fetch(url, { headers: { "user-agent": UA } });
    if (!res.ok) throw new Error(`responded ${res.status}`);
    const items = parse(name === "x" ? await res.text() : await res.json());
    console.log(`${name}: ${items.length} entries`);
    return items;
  } catch (e) {
    const kept = old.filter((i) => i.source === name);
    console.log(`${name}: failed (${e.message}), kept ${kept.length} from the old snapshot`);
    return kept;
  }
}

const items = [
  ...(await load("substack", `https://substack.com/api/v1/reader/feed/profile/${SUBSTACK_USER_ID}`, parseSubstack)),
  ...(await load("x", `https://syndication.twitter.com/srv/timeline-profile/screen-name/${X_HANDLE}`, parseX)),
].sort((a, b) => b.date.localeCompare(a.date));
// Keep a full set per source, so either can stand in alone
const keep = (s) => items.filter((i) => i.source === s).slice(0, MAX_ITEMS);
writeFileSync(file, JSON.stringify([...keep("substack"), ...keep("x")].sort((a, b) => b.date.localeCompare(a.date)), null, 2) + "\n");
