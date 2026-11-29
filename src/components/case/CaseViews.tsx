"use client";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Button } from "@/design-system";
import s from "./case.module.css";

type View = "full" | "tldr";
const VIEWS: { id: View; label: string }[] = [
  { id: "full", label: "Full story" },
  { id: "tldr", label: "TL;DR" },
];

// The case-study layout with a switch between the full story and the TL;DR. Both views are in
// the first HTML; the switch, at the top of the fixed side column, only shows one. The full story is the default, and ?view=tldr
// opens the short one so it can be linked to. Without a TL;DR there is no switch.
export default function CaseViews({ toc, head, full, tldr }: { toc: ReactNode; head: ReactNode; full: ReactNode; tldr?: ReactNode }) {
  const [view, setView] = useState<View>("full");
  const tabs = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (tldr && new URLSearchParams(window.location.search).get("view") === "tldr") setView("tldr");
  }, [tldr]);

  const choose = (v: View) => {
    setView(v);
    const url = new URL(window.location.href);
    if (v === "tldr") { url.searchParams.set("view", "tldr"); url.hash = ""; } else url.searchParams.delete("view");
    window.history.replaceState(window.history.state, "", url);
    // The two versions differ a lot in length, so a reader who switched mid-page starts the other one from its top.
    requestAnimationFrame(() => {
      const panel = document.getElementById(`view-${v}`);
      if (panel && panel.getBoundingClientRect().top < 0) panel.scrollIntoView({ block: "start" });
    });
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const next: View = view === "full" ? "tldr" : "full";
    choose(next);
    tabs.current?.querySelector<HTMLButtonElement>(`#tab-${next}`)?.focus();
  };

  if (!tldr) {
    return (
      <div className={s.layout}>
        {toc}
        <div className={s.body}>{head}{full}</div>
      </div>
    );
  }

  return (
    <div className={s.layout} data-view={view}>
      <aside className={s.side}>
        <div ref={tabs} role="tablist" aria-label="Case study length" className={s.views} onKeyDown={onKey}>
          <span className={s.thumb} aria-hidden="true" />
          {VIEWS.map((v) => (
            <button
              key={v.id} id={`tab-${v.id}`} type="button" role="tab" className={s.view}
              aria-selected={view === v.id} aria-controls={`view-${v.id}`} tabIndex={view === v.id ? 0 : -1}
              onClick={() => choose(v.id)}
            >
              {v.label}
            </button>
          ))}
        </div>
        <div className={s.sideToc}>{toc}</div>
      </aside>
      <div className={s.body}>
        {head}
        <div id="view-full" role="tabpanel" aria-labelledby="tab-full" className={s.panel} hidden={view !== "full"}>{full}</div>
        <div id="view-tldr" role="tabpanel" aria-labelledby="tab-tldr" className={s.panel} hidden={view !== "tldr"}>
          {tldr}
          <Button shape="rect" size="md" className={s.readOn} onClick={() => choose("full")}>
            Read the full story
          </Button>
        </div>
      </div>
    </div>
  );
}
