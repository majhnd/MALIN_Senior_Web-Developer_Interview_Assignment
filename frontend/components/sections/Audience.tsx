import type { AudienceSection } from '@/lib/types';

export function Audience({ data }: { data: AudienceSection }) {
  return (
    <section id={data.anchorId || undefined}>
      <p>{data.statement}</p>
      <h2>{data.label}</h2>
      <p>{data.intro}</p>
      {data.cards.map((c) => (
        <article key={c.title}><h3>{c.title}</h3><p>{c.text}</p></article>
      ))}
    </section>
  );
}
