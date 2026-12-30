import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Icon from './Icon';

const links = [
  { to: '/', label: 'Home' },
  { to: '/stock', label: 'Stock' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact Us' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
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

  const linkClass = ({ isActive }) =>
    `font-label text-label-lg py-gutter-xs transition-colors duration-state-change ${
      isActive
        ? 'text-light-primary border-b-2 border-light-primary'
        : 'text-light-on-surface-variant hover:text-light-primary'
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `px-gutter-sm py-gutter-sm rounded font-label text-label-lg ${
      isActive
        ? 'bg-light-surface-container text-light-primary'
        : 'text-light-on-surface-variant hover:bg-light-surface-container-low'
    }`;

  return (
    <header className="bg-light-surface-container-lowest border-b border-light-outline-variant sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg h-16 flex items-center justify-between gap-gutter-md">
        <Link
          to="/"
          className="flex items-center gap-gutter-sm rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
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
        </Link>

        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-gutter-xl">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass} end={link.to === '/'}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm">
          <Link
            to="/stock"
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm min-h-[40px] rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change"
          >
            View Live Stock
          </Link>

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
        className={`${
          open ? '' : 'hidden'
        } md:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-md`}
      >
        <nav aria-label="Mobile Navigation" className="flex flex-col gap-gutter-sm">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={mobileLinkClass} end={link.to === '/'}>
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}