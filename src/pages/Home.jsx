import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStock } from '../context/StockContext';
import Icon from '../components/Icon';
import SmartImage from '../components/SmartImage';
import StatusBadge from '../components/StatusBadge';
import { pharmacy } from '../data/pharmacy';

export default function Home() {
  const { items, lastSync } = useStock();
  const navigate = useNavigate();
  const [priceQuery, setPriceQuery] = useState('');

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const id = hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, []);

  const filteredPrices = pharmacy.prices.filter(
    (item) =>
      item.name.toLowerCase().includes(priceQuery.toLowerCase()) ||
      item.company.toLowerCase().includes(priceQuery.toLowerCase())
  );

  const preview = items.slice(0, 4);
  const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(pharmacy.address)}&output=embed`;

  return (
    <>
      {/* First screen */}
      <section className="bg-light-primary py-section px-gutter-md md:px-gutter-lg">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg animate-fade-up">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span
                role="status"
                className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm"
              >
                <span className="w-2 h-2 rounded-full bg-light-on-primary-container animate-live-dot" aria-hidden="true" />
                Live Inventory Connected
              </span>
              <span className="font-mono text-mono-sm text-light-on-primary-container">
                Updated {lastSync.slice(0, 10)}
              </span>
            </div>

            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance">
              {pharmacy.name}
            </h1>
            <p className="font-mono text-mono-sm text-light-on-primary-container">
              Drug Licence: {pharmacy.licenceNumber}
            </p>
            <p className="font-body text-body-lg text-light-on-primary-container text-pretty max-w-prose">
              {pharmacy.address}
            </p>
            <a
              href={`tel:${pharmacy.phone}`}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-[44px] rounded bg-light-on-primary text-light-primary font-label text-label-lg hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-all duration-150 w-full sm:w-auto"
            >
              <Icon name="call" className="text-[18px]" />
              Call {pharmacy.phone}
            </a>
            <p className="font-body text-body-md text-light-on-primary-container">
              {pharmacy.openingTimes}
            </p>
          </div>

          <div
            className="lg:col-span-6 flex flex-col gap-gutter-md animate-fade-up"
            style={{ animationDelay: '90ms' }}
          >
            <div className="group border border-light-outline-variant rounded overflow-hidden bg-light-surface-container-low">
              <SmartImage
                src={pharmacy.heroImage}
                fallback="/images/home-hero.svg"
                alt={`${pharmacy.name} clinical pharmacy interior with organized medicine shelves`}
                className="w-full h-72 md:h-80 object-cover group-hover:scale-[1.03] transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stock */}
      <section id="stock" className="scroll-mt-24 py-section px-gutter-md md:px-gutter-lg">
        <div className="max-w-7xl mx-auto flex flex-col gap-gutter-lg">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
            <div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Stock Snapshot
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Browse categories below. Open the full stock catalogue for live batch details.
              </p>
            </div>
            <Link
              to="/stock"
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm min-h-[40px] rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-primary font-label text-label-lg hover:bg-light-surface-container-low hover:border-light-primary transition-all duration-150"
            >
              <span>View stock</span>
              <Icon name="arrow_forward" className="text-[16px]" />
            </Link>
          </div>

          <p className="font-mono text-mono-sm text-light-on-surface-variant">
            Last updated: {pharmacy.lastUpdated}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {pharmacy.categories.map((category) => (
              <Link
                key={category.value}
                to={`/stock?cat=${category.value}`}
                className="group h-full bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col justify-between gap-gutter-md hover:-translate-y-0.5 hover:border-light-primary hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-all duration-200"
              >
                <header className="flex items-center justify-between gap-gutter-sm">
                  <h3 className="font-title text-title-md text-light-on-surface">{category.label}</h3>
                  <Icon
                    name={category.value}
                    className="text-light-primary text-[22px] group-hover:scale-110 transition-transform duration-200"
                  />
                </header>
                <p className="font-body text-body-md text-light-on-surface-variant">{category.text}</p>
              </Link>
            ))}
          </div>

          <div className="mt-gutter-lg">
            <h3 className="font-title text-title-md text-light-on-surface mb-gutter-sm">
              Recent Stock
            </h3>
            {preview.length === 0 ? (
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-xl text-center font-body text-body-md text-light-on-surface-variant">
                No stock items available.
              </div>
            ) : (
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded overflow-x-auto">
                <table className="w-full min-w-[720px] text-left border-collapse">
                  <thead className="bg-light-surface-container border-b border-light-outline-variant">
                    <tr>
                      <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                        Item &amp; Category
                      </th>
                      <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                        Company
                      </th>
                      <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                        Exp. Date
                      </th>
                      <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant">
                    {preview.map((item) => (
                      <tr
                        key={item.id}
                        className="hover:bg-light-surface-container-low transition-colors duration-state-change"
                      >
                        <td className="px-gutter-md py-gutter-sm">
                          <div className="font-title text-title-md text-light-on-surface">{item.name}</div>
                          <div className="font-body text-body-md text-light-on-surface-variant">
                            {item.category}
                          </div>
                        </td>
                        <td className="px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface-variant">
                          {item.company}
                        </td>
                        <td className="px-gutter-md py-gutter-sm font-mono text-mono-sm text-light-on-surface">
                          {item.exp}
                        </td>
                        <td className="px-gutter-md py-gutter-sm">
                          <StatusBadge status={item.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Prices */}
      <section id="prices" className="scroll-mt-24 py-section px-gutter-md md:px-gutter-lg">
        <div className="max-w-7xl mx-auto flex flex-col gap-gutter-lg">
          <div>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Hospital Pharmacy Price List
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Prices in Indian Rupees (₹). Search by medicine name or company.
            </p>
          </div>

          <div className="relative flex-1 flex items-center">
            <Icon name="search" className="text-light-on-surface-variant text-[20px] absolute left-3 pointer-events-none" />
            <input
              type="search"
              value={priceQuery}
              onChange={(event) => setPriceQuery(event.target.value)}
              placeholder="Search medicine name or company..."
              aria-label="Search price list"
              className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest pl-10 pr-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
          </div>

          <p className="font-mono text-mono-sm text-light-on-surface-variant">
            Last updated: {pharmacy.lastUpdated}
          </p>

          {filteredPrices.length === 0 ? (
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-xl text-center font-body text-body-md text-light-on-surface-variant">
              No medicines found
            </div>
          ) : (
            <>
              <div className="md:hidden space-y-gutter-sm">
                {filteredPrices.map((item, index) => (
                  <div
                    key={index}
                    className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-md"
                  >
                    <div className="font-title text-title-md text-light-on-surface">{item.name}</div>
                    <div className="grid grid-cols-2 gap-gutter-sm mt-gutter-sm">
                      <div>
                        <p className="font-label text-label-sm text-light-on-surface-variant">Strength / Pack</p>
                        <p className="font-body text-body-md text-light-on-surface">{item.strengthPack}</p>
                      </div>
                      <div>
                        <p className="font-label text-label-sm text-light-on-surface-variant">Company</p>
                        <p className="font-body text-body-md text-light-on-surface">{item.company}</p>
                      </div>
                      <div>
                        <p className="font-label text-label-sm text-light-on-surface-variant">Price (₹)</p>
                        <p className="font-mono text-mono-sm text-light-primary">{item.price}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="hidden md:block overflow-x-auto">
                <table className="w-full min-w-[720px] text-left border-collapse">
                  <thead className="bg-light-surface-container border-b border-light-outline-variant">
                    <tr>
                      <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                        Medicine Name
                      </th>
                      <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                        Strength / Pack
                      </th>
                      <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                        Company
                      </th>
                      <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant text-right">
                        Price (₹)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant">
                    {filteredPrices.map((item, index) => (
                      <tr
                        key={index}
                        className="hover:bg-light-surface-container-low transition-colors duration-state-change"
                      >
                        <td className="px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface">
                          {item.name}
                        </td>
                        <td className="px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface">
                          {item.strengthPack}
                        </td>
                        <td className="px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface">
                          {item.company}
                        </td>
                        <td className="px-gutter-md py-gutter-sm font-mono text-mono-sm text-light-primary text-right">
                          {item.price}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-24 py-section px-gutter-md md:px-gutter-lg">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-start gap-gutter-sm">
                <Icon name="call" className="text-light-primary text-[24px]" />
                <div>
                  <h2 className="font-title text-title-md text-light-on-surface">Phone</h2>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {pharmacy.phone}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-gutter-sm">
                <a
                  href={`https://wa.me/${pharmacy.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-gutter-sm"
                >
                  <Icon name="sms" className="text-light-primary text-[24px] shrink-0" />
                  <div>
                    <h2 className="font-title text-title-md text-light-on-surface">WhatsApp</h2>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      Chat with the pharmacist
                    </p>
                  </div>
                </a>
              </div>
              <div className="flex items-start gap-gutter-sm">
                <Icon name="schedule" className="text-light-primary text-[24px]" />
                <div>
                  <h2 className="font-title text-title-md text-light-on-surface">Opening Timings</h2>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {pharmacy.openingTimes}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-gutter-sm">
              <a
                href={`tel:${pharmacy.phone}`}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-[44px] rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-all duration-150 w-full sm:w-auto"
              >
                <Icon name="call" className="text-[18px]" />
                Call Now
              </a>
              <a
                href={`https://wa.me/${pharmacy.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-[44px] rounded bg-light-secondary text-light-on-secondary font-label text-label-lg hover:bg-light-secondary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-all duration-150 w-full sm:w-auto"
              >
                <Icon name="sms" className="text-[18px]" />
                WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg">
            <h2 className="font-headline text-headline-md text-light-on-surface mb-gutter-md">
              Location
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant mb-gutter-md">
              {pharmacy.address}
            </p>
            <div className="aspect-video w-full rounded border border-light-outline-variant bg-light-surface-container-low overflow-hidden">
              <iframe
                title="Pharmacy location"
                src={mapUrl}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
