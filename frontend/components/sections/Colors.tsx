import type { ColorsSection } from '@/lib/types';

export function Colors({ data }: { data: ColorsSection }) {
  return (
    <section id={data.anchorId || undefined}>
      {data.slides.map((s) => <p key={s.lineOne}>{s.lineOne} {s.lineTwo}</p>)}
    </section>
  );
}
