import type { HomePage } from '@/lib/types';

export function SiteChrome({ home, children }: { home: HomePage; children: React.ReactNode }) {
  return (
    <>
      <header>
        <nav aria-label="Main">
          {home.header.navLinks.map((l) => (
            <a key={l.anchor} href={`#${l.anchor}`}>{l.label}</a>
          ))}
        </nav>
      </header>
      <main>{children}</main>
      <footer>
        <p>{home.footer.statement}</p>
        <p>{home.footer.copyright}</p>
      </footer>
    </>
  );
}
