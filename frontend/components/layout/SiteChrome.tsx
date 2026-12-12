import type { HomePage } from '@/lib/types';
import { UiProvider } from '@/lib/client/ui-context';
import { Header } from './Header';
import { MobileMenu } from './MobileMenu';
import { Preloader } from './Preloader';
import { SmoothScroll } from './SmoothScroll';
import { TeamPopup } from './TeamPopup';
import { SignupPopup } from './SignupPopup';
import { LazyBackgrounds } from '@/components/ui/LazyBackgrounds';
import { MotionEngine } from '@/components/motion/MotionEngine';
import { ScrambleText } from '@/components/motion/ScrambleText';

export function SiteChrome({ home, children }: { home: HomePage; children: React.ReactNode }) {
  const preload = home.preloader?.enabled ? home.preloader.durationMs : 0;
  return (
    <UiProvider>
      <div className="root root--primary" id="top">
        <MobileMenu header={home.header} footer={home.footer} />
        <Header data={home.header} />
        {preload > 0 && <Preloader durationMs={preload} />}
        <main>{children}</main>
        <TeamPopup footer={home.footer} />
        <SignupPopup data={home.signupPopup} />
        <LazyBackgrounds />
      </div>
      <SmoothScroll lockMs={preload ? preload + 1200 : 0} />
      <MotionEngine />
      <ScrambleText />
    </UiProvider>
  );
}
