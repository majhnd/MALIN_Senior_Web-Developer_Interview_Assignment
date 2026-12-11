import type { SpecificationsSection } from '@/lib/types';

export function Specifications({ data }: { data: SpecificationsSection }) {
  return (
    <section id={data.anchorId || undefined}>
      <h2>{data.titleLineOne} {data.titleLineTwo}</h2>
      {data.groups.map((g) => (
        <div key={g.title}>
          <h3>{g.title}</h3>
          <ul>{g.lines.map((l) => <li key={l.text}>{l.text}</li>)}</ul>
        </div>
      ))}
    </section>
  );
}
