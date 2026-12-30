import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-light-primary border-t border-light-outline-variant py-gutter-xl px-gutter-md md:px-gutter-lg">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-headline text-title-md text-light-on-primary">Evergreen Medical</span>
          <p className="font-body text-body-md text-light-on-primary-container">
            Licensed Community Pharmacy · Reg. #PH-40921-EG
          </p>
          <p className="font-body text-body-md text-light-on-primary-container">420 Meadowbrook Ave, Suite 100</p>
        </div>
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-light-on-primary-container">Navigation</span>
          <div className="flex flex-wrap gap-gutter-md">
            <Link to="/" className="font-body text-body-md text-light-on-primary-container hover:text-light-on-primary-container">
              Home
            </Link>
            <Link to="/stock" className="font-body text-body-md text-light-on-primary-container hover:text-light-on-primary-container">
              Stock
            </Link>
            <Link to="/about" className="font-body text-body-md text-light-on-primary-container hover:text-light-on-primary-container">
              About
            </Link>
            <Link
              to="/contact"
              className="font-body text-body-md text-light-on-primary-container hover:text-light-on-primary-container"
            >
              Contact Us
            </Link>
          </div>
        </div>
        <div className="flex flex-col gap-gutter-xs md:items-end">
          <span className="font-label text-label-md text-light-on-primary-container">Pharmacist Desk</span>
          <p className="font-mono text-mono-sm tabular-nums text-light-on-primary">
            (555) 234-8910 · Mon–Sat 8AM–10PM
          </p>
          <p className="font-body text-body-md text-light-on-primary-container">
            pharmacist@evergreenmedical.org
          </p>
        </div>
      </div>
    </footer>
  );
}