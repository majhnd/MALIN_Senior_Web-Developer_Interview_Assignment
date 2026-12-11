import type { Section } from '@/lib/types';
import { Hero } from './sections/Hero';
import { Specifications } from './sections/Specifications';
import { Audience } from './sections/Audience';
import { PaperScenes } from './sections/PaperScenes';
import { InsideBox } from './sections/InsideBox';
import { Details } from './sections/Details';
import { Colors } from './sections/Colors';

// maps each __component to a section, unknown ones are skipped
export function SectionRenderer({ sections }: { sections: Section[] }) {
  return (
    <>
      {sections.map((section) => {
        const key = `${section.__component}-${section.id}`;
        switch (section.__component) {
          case 'sections.hero':
            return <Hero key={key} data={section} />;
          case 'sections.specifications':
            return <Specifications key={key} data={section} />;
          case 'sections.audience':
            return <Audience key={key} data={section} />;
          case 'sections.paper-scenes':
            return <PaperScenes key={key} data={section} />;
          case 'sections.inside-box':
            return <InsideBox key={key} data={section} />;
          case 'sections.details':
            return <Details key={key} data={section} />;
          case 'sections.colors':
            return <Colors key={key} data={section} />;
          default:
            return null;
        }
      })}
    </>
  );
}
