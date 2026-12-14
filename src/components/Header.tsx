const links = ['home', 'about', 'collection', 'editorial', 'contact'];
export default function Header({ active }: { active: string }) {
  return (
    <header className="sticky top-0 z-10 border-b border-ouro bg-carvao">
      <div className="wrap flex min-h-16 flex-wrap items-center justify-between gap-4">
        <a href="#home" className="font-disp text-lg font-semibold tracking-[.14em]">THE GOLDEN ERA</a>
        <nav aria-label="Principal" className="flex gap-4 overflow-x-auto sm:gap-8">
          {links.map(l => (
            <a key={l} href={`#${l}`} aria-current={active === l ? 'page' : undefined}
              className={`border-b py-1.5 font-mono text-xs capitalize tracking-widest transition-colors hover:border-ouro hover:text-marfim ${active === l ? 'border-ouro text-marfim' : 'border-transparent text-champagne'}`}>{l}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}
