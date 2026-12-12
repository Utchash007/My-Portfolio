import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';

const sections = ['About', 'Experience', 'Projects', 'Contact'];

export default function Header({ homePage = true }: { homePage?: boolean }) {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const prefix = homePage ? '' : '/';

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('focusin', closeOutside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('focusin', closeOutside);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  return (
    <header ref={header} className="site-header">
      <div className="wrap masthead">
        <a className="monogram" href={prefix + '#home'} aria-label="Shariar Hasan home" onClick={() => setOpen(false)}>SH</a>
        <button ref={toggle} className="menu-toggle" aria-expanded={open} aria-controls="navigation"
          aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav id="navigation" aria-label="Main" className={open ? 'is-open' : ''}>
          {sections.map(name => (
            <a key={name} href={prefix + '#' + name.toLowerCase()} onClick={() => setOpen(false)}>{name}</a>
          ))}
          <a href="/Resume-Shariar-Hasan.pdf" download onClick={() => setOpen(false)}>Résumé</a>
        </nav>
      </div>
    </header>
  );
}
