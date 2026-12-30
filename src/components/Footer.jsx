import { Link } from 'react-router-dom';
import { pharmacy } from '../data/pharmacy';

export default function Footer() {
  return (
    <footer className="bg-light-primary border-t border-light-outline-variant py-gutter-xl px-gutter-md md:px-gutter-lg">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-headline text-title-md text-light-on-primary">Evergreen Medical</span>
          <p className="font-body text-body-md text-light-on-primary-container">
            Drug Licence: {pharmacy.licenceNumber}
          </p>
          <p className="font-body text-body-md text-light-on-primary-container">
            {pharmacy.address}
          </p>
          <p className="font-body text-body-md text-light-on-primary-container">
            Last updated: {pharmacy.lastUpdated}
          </p>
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
            {pharmacy.phone} · {pharmacy.openingTimes}
          </p>
          <p className="font-body text-body-md text-light-on-primary-container">
            {pharmacy.email}
          </p>
        </div>
      </div>
    </footer>
  );
}
