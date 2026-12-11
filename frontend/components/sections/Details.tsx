import type { DetailsSection } from '@/lib/types';

export function Details({ data }: { data: DetailsSection }) {
  return (
    <section id={data.anchorId || undefined}>
      {data.cards.map((c, i) => c.label && <p key={i}>{c.label}</p>)}
      {data.videoLabel && <p>{data.videoLabel}</p>}
    </section>
  );
}
