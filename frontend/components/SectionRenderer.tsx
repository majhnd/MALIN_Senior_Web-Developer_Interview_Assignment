import type { Section } from '@/lib/types';
import { HeroDesktop, HeroStatic } from './sections/Hero';
import { SpecsDesktop, SpecsStatic, SpecsTransition } from './sections/Specifications';
import { AudienceDesktop, AudienceStatic, AudienceTransition } from './sections/Audience';
import { PaperDesktop, PaperStatic } from './sections/PaperScenes';
import { InsideBox } from './sections/InsideBox';
import { Details } from './sections/Details';
import { Colors } from './sections/Colors';

type Of<T extends Section['__component']> = Extract<Section, { __component: T }>;

function pick<T extends Section['__component']>(sections: Section[], type: T): Of<T> | undefined {
  return sections.find((s): s is Of<T> => s.__component === type);
}

// Desktop (>=992) is one big scroll scene so the order is fixed here.
// Below that the sections stack in whatever order they have in strapi.
// Unknown components are skipped.
export function SectionRenderer({ sections, footer }: { sections: Section[]; footer?: React.ReactNode }) {
  const hero = pick(sections, 'sections.hero');
  const specs = pick(sections, 'sections.specifications');
  const audience = pick(sections, 'sections.audience');
  const paper = pick(sections, 'sections.paper-scenes');
  const colors = pick(sections, 'sections.colors');

  return (
    <>
      {/* desktop. anchor for who it's for */}
      {audience && <div className="div" data-el="root__div" data-anchor={audience.anchorId || undefined} />}
      <div className="div black-bg__wrapper bc--main-black" data-el="black-bg__wrapper">
        {hero && <HeroDesktop data={hero} />}
        {specs && <SpecsTransition />}
        <div className="div sticky__wrapper" data-el="sticky__wrapper">
          {specs && <SpecsDesktop data={specs} />}
          {audience && <AudienceTransition />}
        </div>
        {audience && <AudienceDesktop data={audience} />}
        <div className="div sticky-wrapper" data-el="sticky-wrapper" data-anchor={paper?.anchorId || undefined}>
          {paper && <PaperDesktop data={paper} />}
        </div>
      </div>

      {/* mobile / tablet */}
      {sections.map((section) => {
        const key = `${section.__component}-${section.id}`;
        switch (section.__component) {
          case 'sections.hero':
            return <HeroStatic key={key} data={section} />;
          case 'sections.specifications':
            return <SpecsStatic key={key} data={section} />;
          case 'sections.audience':
            return <AudienceStatic key={key} data={section} />;
          case 'sections.paper-scenes':
            return <PaperStatic key={key} data={section} />;
          case 'sections.inside-box':
            return <InsideBox key={key} data={section} />;
          case 'sections.details':
            return <Details key={key} data={section} />;
          case 'sections.colors':
            return null;
          default:
            return null;
        }
      })}

      {/* colours + footer share a wrapper */}
      <div className="div scroll-wrapper" data-el="scroll-wrapper">
        {colors && <Colors data={colors} />}
        {footer}
      </div>
    </>
  );
}
