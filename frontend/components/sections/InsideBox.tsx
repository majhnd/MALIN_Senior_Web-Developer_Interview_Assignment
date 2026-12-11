import type { InsideBoxSection } from '@/lib/types';

export function InsideBox({ data }: { data: InsideBoxSection }) {
  return (
    <section id={data.anchorId || undefined}>
      <h2>{data.titleLineOne} {data.titleLineTwo}</h2>
      {data.kit && <article><h3>{data.kit.title}</h3><p>{data.kit.text}</p></article>}
      <p>{data.statement}</p>
      {data.items.map((i) => (
        <article key={i.title}><h3>{i.title}</h3><p>{i.text}</p></article>
      ))}
    </section>
  );
}
