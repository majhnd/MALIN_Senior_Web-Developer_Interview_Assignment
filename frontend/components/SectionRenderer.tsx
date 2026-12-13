import type { HomePage } from '@/lib/types';
import { HeroDesktop, HeroStatic } from './sections/Hero';
import { SpecsDesktop, SpecsStatic, SpecsTransition } from './sections/Specifications';
import { AudienceDesktop, AudienceStatic, AudienceTransition } from './sections/Audience';
import { PaperDesktop, PaperStatic } from './sections/PaperScenes';
import { InsideDesktop, InsideStatic, InsideTransition } from './sections/InsideBox';
import { DetailsDesktop, DetailsStatic } from './sections/Details';
import { ColorsDesktop, ColorsStatic } from './sections/Colors';

// Every section is rendered twice and css shows one of them:
//  - desktop (>=992): one long scroll scene. the transitions and sticky wrappers belong
//    between sections, so this part is written out by hand
//  - mobile / tablet: plain sections stacked in page order
// A section left empty in strapi is skipped in both.
export function SectionRenderer({ home, footer }: { home: HomePage; footer?: React.ReactNode }) {
  const { hero, specifications: specs, audience, paperScenes: paper, insideBox: inside, details, colors } = home;

  return (
    <>
      {/* desktop. anchor for who it's for */}
      {audience && <div className="div" data-el="root__div" data-anchor={audience.anchorId} />}
      <div className="div black-bg__wrapper bc--main-black" data-el="black-bg__wrapper">
        {hero && <HeroDesktop data={hero} />}
        {specs && <SpecsTransition />}
        <div className="div sticky__wrapper" data-el="sticky__wrapper">
          {specs && <SpecsDesktop data={specs} />}
          {audience && <AudienceTransition />}
        </div>
        {audience && <AudienceDesktop data={audience} />}
        <div className="div sticky-wrapper" data-el="sticky-wrapper" data-anchor={paper?.anchorId}>
          {paper && <PaperDesktop data={paper} />}
          {inside && <InsideTransition data={inside} />}
        </div>
      </div>
      {inside && <InsideDesktop data={inside} />}
      {details && <DetailsDesktop data={details} />}

      {/* mobile / tablet */}
      {hero && <HeroStatic data={hero} />}
      {specs && <SpecsStatic data={specs} />}
      {audience && <AudienceStatic data={audience} />}
      {paper && <PaperStatic data={paper} />}
      {inside && <InsideStatic data={inside} />}
      {details && <DetailsStatic data={details} />}
      {colors && <ColorsStatic data={colors} />}

      {/* colours + footer share a wrapper */}
      <div className="div scroll-wrapper" data-el="scroll-wrapper">
        {colors && <ColorsDesktop data={colors} />}
        {footer}
      </div>
    </>
  );
}
