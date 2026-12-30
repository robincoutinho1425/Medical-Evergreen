import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Icon from './Icon';

const sectionLinks = [
  { to: '/', label: 'Home', section: null, isPage: true },
  { to: '/licence', label: 'Licence', section: null, isPage: true },
  { to: '/pharmacist', label: 'Pharmacist', section: null, isPage: true },
  { to: '/stock', label: 'Stock', section: null, isPage: true },
  { to: '/contact', label: 'Contact', section: null, isPage: true },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const scrollToSection = (section, isPage, to) => {
    if (isPage) {
      navigate(to === null ? '/' : to);
      setOpen(false);
      return;
    }
    if (!section) {
      window.scrollTo(0, 0);
      setOpen(false);
      return;
    }
    if (window.location.pathname === '/' || window.location.pathname === '') {
      window.location.hash = section;
    } else {
      navigate({ pathname: '/', hash: `#${section}` });
    }
    setOpen(false);
  };

  const linkClass = (active) =>
    `font-label text-label-lg py-gutter-xs transition-colors duration-state-change ${
      active ? 'text-light-primary' : 'text-light-on-surface-variant hover:text-light-primary'
    }`;

  const mobileLinkClass = (active) =>
    `px-gutter-sm py-gutter-sm rounded font-label text-label-lg ${
      active ? 'bg-light-surface-container text-light-primary' : 'text-light-on-surface-variant hover:bg-light-surface-container-low'
    }`;

  return (
    <header className="bg-light-surface-container-lowest border-b border-light-outline-variant sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg h-16 flex items-center justify-between gap-gutter-md">
        <LinkLogo />
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-gutter-xl">
          {sectionLinks.map((link) => (
            <a
              key={link.to}
              onClick={() => scrollToSection(link.section, link.isPage, link.to)}
              className={`cursor-pointer ${linkClass(link.isPage && window.location.pathname === link.to)}`}
              aria-current={link.isPage && window.location.pathname === link.to ? 'page' : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low"
          >
            <Icon name={open ? 'close' : 'menu'} className="text-[20px]" />
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={`${open ? '' : 'hidden'} md:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-md`}
      >
        <nav aria-label="Mobile Navigation" className="flex flex-col gap-gutter-sm">
          {sectionLinks.map((link) => (
            <a
              key={link.to}
              onClick={() => scrollToSection(link.section, link.isPage, link.to)}
              className={`cursor-pointer ${mobileLinkClass(link.isPage && window.location.pathname === link.to)}`}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function LinkLogo() {
  const navigate = useNavigate();
  return (
    <a
      onClick={() => {
        if (window.location.pathname !== '/') navigate('/');
        else window.scrollTo(0, 0);
      }}
      className="flex items-center gap-gutter-sm rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
      role="link"
      aria-label="Evergreen Medical home"
    >
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true" className="shrink-0">
        <rect width="32" height="32" rx="4" fill="#00432E" />
        <path
          d="M14 7H18V14H25V18H18V25H14V18H7V14H14V7Z"
          fill="#FFFFFF"
        />
        <path d="M23 7C19.5 7 17.5 9 17.5 12.5C21 12.5 23 10.5 23 7Z" fill="#8CD2B1" />
      </svg>
      <span className="font-headline text-title-lg text-light-primary">Evergreen Medical</span>
    </a>
  );
}
