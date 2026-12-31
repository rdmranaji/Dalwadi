"use client";
import { useState } from "react";
import DocList from "./DocList";
import { groups } from "@/lib/knowledge";

export default function KnowledgeBank() {
  const [query, setQuery] = useState("");
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = groups
    .map((g) => ({ ...g, docs: g.docs.filter((x) => { const text = `${g.name} ${x.title} ${x.date} ${x.source}`.toLowerCase(); return words.every((w) => text.includes(w)); }) }))
    .filter((g) => g.docs.length);
  const count = shown.reduce((n, g) => n + g.docs.length, 0);

  function share(id: string, name: string) {
    const link = `${location.origin}${location.pathname}#${id}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(`${name}: ${link}`)}`, "_blank", "noopener");
  }

  return (
    <div className="wrap bank">
      <div className="bank-side">
        <label className="search">Search documents
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="For example, CRA-4 or packing" />
        </label>
        <p className="small" aria-live="polite">{count === 1 ? "1 document" : `${count} documents`}</p>
        <nav aria-label="Document groups">
          {shown.map((g) => <a key={g.id} href={`#${g.id}`}>{g.name} <span>{g.docs.length}</span></a>)}
        </nav>
      </div>
      <div>
        {shown.map((g) => (
          <section key={g.id} id={g.id} className="bank-group">
            <div className="bank-head">
              <h2>{g.name}</h2>
              <button type="button" onClick={() => share(g.id, g.name)} aria-label={`Share ${g.name} on WhatsApp`}>Share on WhatsApp</button>
            </div>
            <p>{g.intro}</p>
            <DocList docs={g.docs} />
          </section>
        ))}
        {!count && <p className="none">No document matches &ldquo;{query}&rdquo;. Try one word, such as &ldquo;overheads&rdquo; or &ldquo;2025&rdquo;.</p>}
      </div>
    </div>
  );
}
