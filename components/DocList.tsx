import type { Doc } from "@/lib/knowledge";

export default function DocList({ docs }: { docs: Doc[] }) {
  return (
    <ul className="docs">
      {docs.map((x) => (
        <li key={x.url + x.title}>
          <a href={x.url} target="_blank" rel="noopener">{x.title}</a>
          <span>{[x.date, x.source].filter(Boolean).join(" · ")}</span>
        </li>
      ))}
    </ul>
  );
}
