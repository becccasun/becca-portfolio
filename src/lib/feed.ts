/**
 * The Writing page feed: Rebecca's recent Substack notes and restacks, and her posts on X.
 *
 * Neither service offers a free official feed for this, so both sources are the public
 * endpoints their own web pages read:
 *   - Substack: the profile activity feed (notes she wrote, notes and posts she restacked).
 *   - X: the timeline behind the embeddable profile widget. X rate-limits this one hard, so
 *     a failed fetch is expected now and then.
 *
 * Each source is fetched on its own and revalidated every ten minutes. When one fails, the
 * feed uses that source's entries from FEED_SNAPSHOT (feed-snapshot.json, committed), so the
 * section never comes up empty. Refresh the snapshot with `node scripts/feed-snapshot.mjs`.
 *
 * Everything here ends up as plain React text and as href / src attributes. Links are built
 * from ids and checked handles, or required to be https; images must sit on a known host.
 */
import snapshot from "./feed-snapshot.json";
import { parseSubstack, parseX, SUBSTACK_USER_ID, X_HANDLE, MAX_ITEMS, UA, type FeedItem } from "./feed-parse";

export { SUBSTACK_URL, X_URL, type FeedItem } from "./feed-parse";

const REVALIDATE_SECONDS = 600;

async function fetchSubstack(): Promise<FeedItem[]> {
  const res = await fetch(`https://substack.com/api/v1/reader/feed/profile/${SUBSTACK_USER_ID}`, {
    headers: { "user-agent": UA, accept: "application/json" },
    next: { revalidate: REVALIDATE_SECONDS },
  });
  if (!res.ok) throw new Error(`substack responded ${res.status}`);
  return parseSubstack(await res.json());
}

async function fetchX(): Promise<FeedItem[]> {
  const res = await fetch(`https://syndication.twitter.com/srv/timeline-profile/screen-name/${X_HANDLE}`, {
    headers: { "user-agent": UA, accept: "text/html" },
    next: { revalidate: REVALIDATE_SECONDS },
  });
  if (!res.ok) throw new Error(`x responded ${res.status}`);
  return parseX(await res.text());
}

/* ------------------------------------------------------------------ */
/*  Together                                                           */
/* ------------------------------------------------------------------ */

const FEED_SNAPSHOT = snapshot as FeedItem[];

async function source(name: FeedItem["source"], load: () => Promise<FeedItem[]>): Promise<{ items: FeedItem[]; live: boolean }> {
  try {
    return { items: await load(), live: true };
  } catch {
    return { items: FEED_SNAPSHOT.filter((i) => i.source === name), live: false };
  }
}

/** Newest first, both sources mixed. `live` says which sources answered this time. */
export async function getFeed(): Promise<{ items: FeedItem[]; live: { substack: boolean; x: boolean } }> {
  const [substack, x] = await Promise.all([source("substack", fetchSubstack), source("x", fetchX)]);
  const items = [...substack.items, ...x.items].sort((a, b) => b.date.localeCompare(a.date)).slice(0, MAX_ITEMS);
  return { items, live: { substack: substack.live, x: x.live } };
}
