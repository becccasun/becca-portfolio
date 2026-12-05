import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import Feed from "@/components/Feed";
import { getBlogPosts, MEDIUM_URL, type BlogPost } from "@/lib/blogs";
import MoreRows from "./MoreRows";
import { getFeed, SUBSTACK_URL, X_URL } from "@/lib/feed";
import s from "./writing.module.css";
import { withBase } from "@/lib/base";

export const metadata: Metadata = {
  title: "Writing, by Rebecca Sun",
  description: "Writing about design, and about learning to build.",
};

// Articles shown before the "Show more" button
const SHOWN = 3;

const row = (post: BlogPost) => (
  <li key={post.id}>
    <a href={withBase(`/writing/${post.id}`)} className={s.row}>
      <span className={s.thumb}>
        {post.image && <Image src={post.image} alt="" fill sizes="(max-width: 720px) 100vw, 200px" />}
      </span>
      <span className={s.body}>
        {post.series && <span className={s.series}>{post.series}</span>}
        <span className={s.title}>{post.title}</span>
        <span className={s.excerpt}>{post.excerpt}</span>
      </span>
      <span className={s.detail}>
        <time dateTime={post.date}>{post.dateLabel}</time>
        <span>{post.minutes} min read</span>
        {post.publication && <span>{post.publication}</span>}
      </span>
    </a>
  </li>
);

// Articles are read live from Medium (revalidated hourly) and the feed from Substack and X (every ten
// minutes). Each has a committed snapshot for when its source is down.
export default async function WritingPage() {
  const [{ posts }, { items }] = await Promise.all([getBlogPosts(), getFeed()]);

  return (
    <>
      <Header />
      <main className={s.page}>
        <header className={s.head}>
          <h1 className={s.heading}>Writing about design, and about learning to build.</h1>
        </header>

        <section className={s.section}>
          <div className={s.sectionHead}>
            <h2 className={s.sectionTitle}>My writing</h2>
            <a href={MEDIUM_URL} target="_blank" rel="noreferrer" className={s.follow}>Follow on Medium ↗</a>
          </div>

          <ul className={s.list}>{posts.slice(0, SHOWN).map(row)}</ul>
          {posts.length > SHOWN && (
            <MoreRows>
              <ul className={`${s.list} ${s.rest}`}>{posts.slice(SHOWN).map(row)}</ul>
            </MoreRows>
          )}
        </section>

        {items.length > 0 && (
          <section className={s.section}>
            <div className={s.sectionHead}>
              <h2 className={s.sectionTitle}>Feed</h2>
              <span className={s.links}>
                <a href={SUBSTACK_URL} target="_blank" rel="noreferrer" className={s.follow}>Substack ↗</a>
                <a href={X_URL} target="_blank" rel="noreferrer" className={s.follow}>X ↗</a>
              </span>
            </div>
            <Feed items={items} year={new Date().getUTCFullYear()} />
          </section>
        )}
      </main>
    </>
  );
}
