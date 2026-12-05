/** Pure parsing for the Writing page feed. No Next.js and no imports, so scripts/feed-snapshot.mjs can run this file too. See feed.ts. */

export const SUBSTACK_URL = "https://substack.com/@beqscreatives";
export const X_URL = "https://x.com/becccasun";

export const SUBSTACK_USER_ID = 312115268;
export const X_HANDLE = "becccasun";
export const MAX_ITEMS = 20;
// Both endpoints turn away requests that don't look like a browser
export const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36";

export type FeedItem = {
  id: string;
  source: "substack" | "x";
  /** note / post: her own words. restack / repost: someone else's, shared by her. */
  kind: "note" | "restack" | "post" | "repost";
  /** ISO time she posted or shared the entry */
  date: string;
  /** Who wrote the entry, when she is sharing someone else's */
  author: string | null;
  /** Title of a restacked article */
  title: string | null;
  text: string;
  images: { src: string; width: number; height: number }[];
  href: string;
};

/* eslint-disable @typescript-eslint/no-explicit-any */

const HANDLE = /^[A-Za-z0-9_-]{1,40}$/;

function isHttps(url: unknown): url is string {
  return typeof url === "string" && /^https:\/\//i.test(url);
}

function tidy(text: unknown): string {
  return typeof text === "string" ? text.replace(/\r/g, "").replace(/[ \t]+\n/g, "\n").replace(/\n{2,}/g, "\n").trim() : "";
}

function isoDate(value: unknown): string | null {
  const d = new Date(typeof value === "string" ? value : NaN);
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
}

/* ------------------------------------------------------------------ */
/*  Substack                                                           */
/* ------------------------------------------------------------------ */

const SUBSTACK_IMAGE_HOSTS = ["substack-post-media.s3.amazonaws.com", "substackcdn.com", "bucketeer-e05bbc84-baa3-437e-9518-adb32be77984.s3.amazonaws.com"];

/** Substack's image service: resizes, and turns phone uploads (HEIC) into a format every browser shows. */
function substackImage(url: unknown, width = 480): string | null {
  if (!isHttps(url)) return null;
  let host: string;
  try {
    host = new URL(url).hostname;
  } catch {
    return null;
  }
  if (!SUBSTACK_IMAGE_HOSTS.includes(host)) return null;
  // A URL that already went through the image service carries the original after the last "/https"
  const original = host === "substackcdn.com" ? decodeURIComponent(url.slice(url.lastIndexOf("/https") + 1)) : url;
  if (!isHttps(original)) return null;
  return `https://substackcdn.com/image/fetch/w_${width},c_limit,f_auto,q_auto:good,fl_progressive:steep/${encodeURIComponent(original)}`;
}

export function parseSubstack(data: any): FeedItem[] {
  const items: FeedItem[] = [];
  for (const it of Array.isArray(data?.items) ? data.items : []) {
    const type = it?.context?.type;
    const date = isoDate(it?.context?.timestamp);
    if (!date) continue;

    if ((type === "note" || type === "comment_restack") && it.comment) {
      const c = it.comment;
      // A note that answers someone else's is a comment, which the feed leaves out
      if (type === "note" && (c.ancestor_path || (it.parentComments?.length ?? 0) > 0)) continue;
      if (!HANDLE.test(c.handle ?? "") || !Number.isFinite(c.id)) continue;
      const images = (Array.isArray(c.attachments) ? c.attachments : [])
        .filter((a: any) => a?.type === "image" && a.explicit !== true)
        .map((a: any) => ({ src: substackImage(a.imageUrl), width: Number(a.imageWidth) || 1, height: Number(a.imageHeight) || 1 }))
        .filter((a: any) => a.src)
        .slice(0, 4);
      const text = tidy(c.body);
      if (!text && images.length === 0) continue;
      items.push({
        id: `substack-${it.entity_key}`,
        source: "substack",
        kind: type === "note" ? "note" : "restack",
        date,
        author: type === "note" ? null : tidy(c.name) || c.handle,
        title: null,
        text,
        images,
        href: `https://substack.com/@${c.handle}/note/c-${c.id}`,
      });
    } else if (type === "post_restack" && it.post && isHttps(it.post.canonical_url)) {
      const p = it.post;
      const cover = substackImage(p.cover_image);
      items.push({
        id: `substack-${it.entity_key}`,
        source: "substack",
        kind: "restack",
        date,
        author: tidy(it.publication?.name) || tidy(p.publishedBylines?.[0]?.name) || null,
        title: tidy(p.title) || null,
        text: tidy(p.subtitle) || tidy(p.description),
        // Covers come in any shape; the row draws them at a fixed height
        images: cover ? [{ src: cover, width: 3, height: 2 }] : [],
        href: p.canonical_url,
      });
    }
  }
  return items;
}

/* ------------------------------------------------------------------ */
/*  X                                                                  */
/* ------------------------------------------------------------------ */

/** Swap t.co short links for the address they point to, and drop the trailing link to the post's own media. */
function tweetText(t: any): string {
  let text = typeof t.full_text === "string" ? t.full_text : typeof t.text === "string" ? t.text : "";
  for (const m of [...(t.entities?.media ?? []), ...(t.extended_entities?.media ?? [])]) {
    if (typeof m?.url === "string") text = text.split(m.url).join("");
  }
  for (const u of t.entities?.urls ?? []) {
    if (typeof u?.url === "string" && typeof u.display_url === "string") text = text.split(u.url).join(u.display_url);
  }
  return tidy(text.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">"));
}

function tweetImages(t: any): FeedItem["images"] {
  const media = t.extended_entities?.media ?? t.entities?.media ?? [];
  return (Array.isArray(media) ? media : [])
    .map((m: any) => {
      const src = m?.media_url_https;
      if (!isHttps(src) || new URL(src).hostname !== "pbs.twimg.com") return null;
      const size = m.original_info ?? m.sizes?.large ?? {};
      return { src: `${src}?name=small`, width: Number(size.width ?? size.w) || 1, height: Number(size.height ?? size.h) || 1 };
    })
    .filter((m): m is FeedItem["images"][number] => m !== null)
    .slice(0, 4);
}

export function parseX(html: string, handle: string = X_HANDLE): FeedItem[] {
  const m = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
  if (!m) throw new Error("x timeline had no data");
  const entries = JSON.parse(m[1])?.props?.pageProps?.timeline?.entries;
  if (!Array.isArray(entries)) throw new Error("x timeline had no entries");

  const items: FeedItem[] = [];
  for (const e of entries) {
    const t = e?.content?.tweet;
    const id = t?.id_str;
    const date = isoDate(t?.created_at);
    if (!t || !date || !/^\d+$/.test(id ?? "")) continue;

    const original = t.retweeted_status;
    if (original) {
      const from = original.user?.screen_name;
      items.push({
        id: `x-${id}`,
        source: "x",
        kind: "repost",
        date,
        author: tidy(original.user?.name) || (HANDLE.test(from ?? "") ? `@${from}` : null),
        title: null,
        text: tweetText(original),
        images: tweetImages(original),
        href: `https://x.com/${handle}/status/${id}`,
      });
      continue;
    }

    // Replies to other people are comments, which the feed leaves out. A reply to herself is a thread, and stays.
    const replyTo = t.in_reply_to_screen_name;
    const isReply = Boolean(t.in_reply_to_status_id_str || replyTo || /^@\w/.test(t.full_text ?? t.text ?? ""));
    if (isReply && String(replyTo ?? "").toLowerCase() !== handle.toLowerCase()) continue;
    // The timeline can carry other accounts' posts as conversation context
    if (t.user?.screen_name && String(t.user.screen_name).toLowerCase() !== handle.toLowerCase()) continue;

    const text = tweetText(t);
    const images = tweetImages(t);
    if (!text && images.length === 0) continue;
    items.push({ id: `x-${id}`, source: "x", kind: "post", date, author: null, title: null, text, images, href: `https://x.com/${handle}/status/${id}` });
  }
  return items;
}
