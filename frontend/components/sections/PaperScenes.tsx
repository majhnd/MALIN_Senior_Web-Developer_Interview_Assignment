import type { PaperScenesSection } from '@/lib/types';

export function PaperScenes({ data }: { data: PaperScenesSection }) {
  return (
    <section id={data.anchorId || undefined}>
      <h2>{data.titleLineOne} {data.titleLineTwo}</h2>
      {data.slides.map((s) => (
        <article key={s.title}><p>{s.heading}</p><h3>{s.title}</h3><p>{s.text}</p></article>
      ))}
    </section>
  );
}
