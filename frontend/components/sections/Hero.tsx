import type { HeroSection } from '@/lib/types';

export function Hero({ data }: { data: HeroSection }) {
  return (
    <section id={data.anchorId || undefined}>
      <h1>{data.titleLineOne} {data.titleLineTwo}</h1>
    </section>
  );
}
