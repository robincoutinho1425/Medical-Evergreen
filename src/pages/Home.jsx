import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStock } from '../context/StockContext';
import Icon from '../components/Icon';
import SmartImage from '../components/SmartImage';
import StatusBadge from '../components/StatusBadge';

const categoryCards = [
  {
    to: '/stock?cat=Medicines',
    title: 'Medicines & Syrups',
    icon: 'medication',
    text: 'Liquid formulations, antibiotics, and prescription therapeutics.',
  },
  {
    to: '/stock?cat=Vaccines',
    title: 'Vaccines & Cold-Chain',
    icon: 'vaccines',
    text: '2°C–8°C temperature-logged immunization vials and boosters.',
  },
  {
    to: '/stock?cat=Tablets',
    title: 'Tablets & Capsules',
    icon: 'pill',
    text: 'Oral prescription and OTC strips with verified batch dates.',
  },
  {
    to: '/stock?cat=Supplies',
    title: 'Medical Supplies',
    icon: 'medical_services',
    text: 'Diagnostics, sterile consumables, and clinical care kits.',
  },
];

const stats = [
  { value: '148', label: 'Active Batches' },
  { value: '24', label: 'Cold-Chain Vaccines' },
  { value: '100%', label: 'Expiry Verified' },
];

export default function Home() {
  const { items, lastSync } = useStock();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const handleSearch = (event) => {
    event.preventDefault();
    const trimmed = query.trim();
    navigate(trimmed ? `/stock?q=${encodeURIComponent(trimmed)}` : '/stock');
  };

  const preview = items.slice(0, 4);

  return (
    <>
      <section className="bg-light-surface-container-lowest border-b border-light-outline-variant py-section px-gutter-md md:px-gutter-lg">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg animate-fade-up">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span
                role="status"
                className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm"
              >
                <span className="w-2 h-2 rounded-full bg-on-success-container animate-live-dot" aria-hidden="true" />
                Live Inventory Connected
              </span>
              <span className="font-mono text-mono-sm text-light-on-surface-variant">
                Updated {lastSync.slice(0, 10)}
              </span>
            </div>

            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              Clinical Pharmacy with Verified Live Stock
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
              Check real-time availability of medicines, cold-chain vaccines, tablets, and medical
              supplies—complete with manufacturer, manufacture date, and expiry verification before
              you visit.
            </p>

            <form
              onSubmit={handleSearch}
              className="bg-light-surface border border-light-outline-variant rounded p-gutter-md flex flex-col sm:flex-row gap-gutter-sm transition-colors duration-200 focus-within:border-light-primary"
            >
              <div className="relative flex-1 flex items-center">
                <Icon
                  name="search"
                  className="text-light-on-surface-variant text-[20px] absolute left-3 pointer-events-none"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search medicine, vaccine, or manufacturer..."
                  aria-label="Search live medical stock"
                  className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest pl-10 pr-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none transition-colors duration-150"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-[40px] rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-all duration-150"
              >
                Check Stock
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-gutter-md">
              <Link
                to="/stock"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm min-h-[40px] rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container active:scale-[0.98] transition-all duration-150"
              >
                <Icon name="inventory_2" className="text-[18px]" />
                Open Full Stock Catalog
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-[40px] rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-primary font-label text-label-lg hover:bg-light-surface-container-low hover:border-light-primary active:scale-[0.98] transition-all duration-150"
              >
                Contact Pharmacist
              </Link>
            </div>
          </div>

          <div
            className="lg:col-span-6 flex flex-col gap-gutter-md animate-fade-up"
            style={{ animationDelay: '90ms' }}
          >
            <div className="group border border-light-outline-variant rounded overflow-hidden bg-light-surface-container-low">
              <SmartImage
                src="https://lh3.googleusercontent.com/aida/ALJJyrAiHXrKB3DV1hekaKVvfdDaUj3TVOXezJlOsK4zzyxCcTTx-BWiErPt_vSZiGR-RtxQ0eBX1aXEG1ZvuUWr7m3NR94t1WZ22N--N9V0FoSC65ujb-1qhzKz7HbusjjjDz0MFEdYZg7pZ_8O3AVoCr8_Xnc8JonnDd3U0EKvfDbayYeHDCPvWF5Sd8X1elh4_Ks3Qz_euNWyuv-7akuowThtEWC_LGQiq-QW91ntJShjhgt9BVeCZlX1"
                fallback="/images/home-hero.svg"
                alt="Evergreen Medical clinical pharmacy interior with organized medicine shelves"
                className="w-full h-72 md:h-80 object-cover group-hover:scale-[1.03] transition-transform duration-300"
              />
            </div>
            <div className="grid grid-cols-3 gap-gutter-md">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-light-surface border border-light-outline-variant rounded p-gutter-md hover:-translate-y-0.5 hover:border-light-primary transition-all duration-200"
                >
                  <p className="font-mono text-title-lg tabular-nums text-light-primary">{stat.value}</p>
                  <p className="font-body text-body-md text-light-on-surface-variant">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-section px-gutter-md md:px-gutter-lg animate-fade-up">
        <div className="max-w-7xl mx-auto flex flex-col gap-gutter-lg">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
            <div>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                Browse by Stock Category
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Select a department to inspect live quantities, manufacturers, and batch expiry dates.
              </p>
            </div>
            <Link
              to="/stock"
              className="group font-label text-label-lg text-light-primary hover:underline inline-flex items-center gap-gutter-xs self-start sm:self-auto"
            >
              <span>View all categories</span>
              <Icon
                name="arrow_forward"
                className="text-[18px] group-hover:translate-x-0.5 transition-transform duration-150"
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {categoryCards.map((category) => (
              <Link
                key={category.title}
                to={category.to}
                className="group h-full bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col justify-between gap-gutter-md hover:-translate-y-0.5 hover:border-light-primary hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-all duration-200"
              >
                <header className="flex items-center justify-between gap-gutter-sm">
                  <h3 className="font-title text-title-md text-light-on-surface">{category.title}</h3>
                  <Icon
                    name={category.icon}
                    className="text-light-primary text-[22px] group-hover:scale-110 transition-transform duration-200"
                  />
                </header>
                <p className="font-body text-body-md text-light-on-surface-variant">{category.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-section px-gutter-md md:px-gutter-lg">
        <div className="max-w-7xl mx-auto flex flex-col gap-gutter-md">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
            <div>
              <h2 className="font-headline text-headline-md text-light-on-surface">Recent Stock Snapshot</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Sample live records from our pharmacy inventory. Open the Stock page for full filtering
                and staff sync.
              </p>
            </div>
            <Link
              to="/stock"
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm min-h-[40px] rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-primary font-label text-label-lg hover:bg-light-surface-container-low transition-colors duration-state-change self-start sm:self-auto"
            >
              Inspect Full Table
            </Link>
          </div>

          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded overflow-x-auto">
            <table className="w-full min-w-[720px] text-left border-collapse">
              <thead className="bg-light-surface-container border-b border-light-outline-variant">
                <tr>
                  <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                    Item &amp; Category
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                    Company / Manufacturer
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                    Mfg. Date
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
                  <tr key={item.id} className="hover:bg-light-surface-container-low">
                    <td className="px-gutter-md py-gutter-sm">
                      <div className="font-title text-title-md text-light-on-surface">{item.name}</div>
                      <div className="font-body text-body-md text-light-on-surface-variant">
                        {item.category}
                      </div>
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface-variant">
                      {item.company}
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-mono text-mono-md tabular-nums text-light-on-surface">
                      {item.mfg}
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-mono text-mono-md tabular-nums text-light-on-surface">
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
        </div>
      </section>
    </>
  );
}