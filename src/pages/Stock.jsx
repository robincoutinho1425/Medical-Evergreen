import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useStock } from '../context/StockContext';
import Icon from '../components/Icon';
import StatusBadge from '../components/StatusBadge';
import BatchDrawer from '../components/BatchDrawer';
import { categories, statusFilters, validCategories } from '../data/stock';

const sortOptions = [
  { value: 'name', label: 'Sort: Name (A–Z)' },
  { value: 'expiry-asc', label: 'Sort: Earliest Expiry (FEFO)' },
  { value: 'mfg-desc', label: 'Sort: Newest Manufacture' },
];

const itemImage = 'https://lh3.googleusercontent.com/aida/ALJJyrBYOOFkAKpeW_ZJjv_tJxRh_0CiRH2mG9Nz9_KbQtyf3TCZSKd-_3ZFUp7flvANi__OMthhi4gO_7CO29zoYc8FTp5GnCVoDG0l7rqIWO1JyI2czNhd7E5PQT187PHo9x2ToUeewMPuxPPi1CWfpPZ1EhHmfpDExlz0Y3zP5jlxWYH0SGEdt-zXx4tXr0Td3pTXKd1Wgjs-52Ch92M3io7b1WpZBxMKcYLro8-8-6vvuTxpYjdzxZ16Lg';

export default function Stock() {
  const { items, lastSync, syncStock, restock } = useStock();
  const [searchParams] = useSearchParams();
  const paramCategory = searchParams.get('cat');
  const paramQuery = searchParams.get('q');

  const [activeCategory, setActiveCategory] = useState(
    () => (paramCategory && validCategories.has(paramCategory) ? paramCategory : 'All')
  );
  const [activeStatus, setActiveStatus] = useState('All');
  const [query, setQuery] = useState(paramQuery ?? '');
  const [sortBy, setSortBy] = useState('name');
  const [isStaffMode, setIsStaffMode] = useState(false);
  const [viewMode, setViewMode] = useState('cards');
  const [selectedId, setSelectedId] = useState(null);
  const [syncing, setSyncing] = useState(false);

  const categoryCounts = useMemo(() => {
    const counts = { All: items.length };
    items.forEach((item) => {
      counts[item.category] = (counts[item.category] ?? 0) + 1;
    });
    return counts;
  }, [items]);

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const filtered = items.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const matchesStatus = activeStatus === 'All' || item.status === activeStatus;
      const matchesQuery =
        !normalizedQuery ||
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.company.toLowerCase().includes(normalizedQuery) ||
        item.batch.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesStatus && matchesQuery;
    });

    return filtered.sort((a, b) => {
      if (sortBy === 'expiry-asc') return a.exp.localeCompare(b.exp);
      if (sortBy === 'mfg-desc') return b.mfg.localeCompare(a.mfg);
      return a.name.localeCompare(b.name);
    });
  }, [items, activeCategory, activeStatus, query, sortBy]);

  const selectedItem = items.find((item) => item.id === selectedId) ?? null;

  const handleSync = async () => {
    setSyncing(true);
    try {
      await syncStock();
    } finally {
      setSyncing(false);
    }
  };

  const handleRestock = (id) => {
    restock(id, 20);
  };

  const modeButtonClass = (active) =>
    `px-gutter-md py-gutter-xs rounded font-label text-label-md transition-colors duration-state-change ${
      active
        ? 'bg-light-primary text-light-on-primary'
        : 'text-light-on-surface-variant hover:text-light-on-surface'
    }`;

  const viewButtonClass = (active) =>
    `inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded font-label text-label-md transition-colors duration-state-change ${
      active
        ? 'bg-light-primary text-light-on-primary'
        : 'text-light-on-surface-variant hover:text-light-on-surface'
    }`;

  return (
    <div className="py-gutter-xl px-gutter-md md:px-gutter-lg">
      <div className="max-w-7xl mx-auto flex flex-col gap-gutter-lg">
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
          <div>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Live Medical Stock &amp; Batch Inventory
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant text-balance">
              Frontend-simulated live database view showing medicines, vaccines, tablets, and medical
              supplies with manufacturer, manufacture date, and expiry date.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm">
            <div
              className="inline-flex rounded border border-light-outline-variant bg-light-surface p-gutter-xs"
              role="group"
              aria-label="View mode"
            >
              <button
                type="button"
                onClick={() => setIsStaffMode(false)}
                aria-pressed={!isStaffMode}
                className={modeButtonClass(!isStaffMode)}
              >
                Customer View
              </button>
              <button
                type="button"
                onClick={() => setIsStaffMode(true)}
                aria-pressed={isStaffMode}
                className={modeButtonClass(isStaffMode)}
              >
                Staff View
              </button>
            </div>

            <button
              type="button"
              onClick={handleSync}
              disabled={syncing}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm min-h-[40px] rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <Icon name="sync" className={`text-[18px] ${syncing ? 'animate-spin' : ''}`} />
              <span>{syncing ? 'Fetching DB...' : 'Sync Live Stock'}</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-gutter-sm px-gutter-sm">
          <p className="font-mono text-mono-sm text-light-on-surface-variant">
            DB Status: Connected (Frontend Mock Store) · Last fetched:{' '}
            <span className="tabular-nums">{lastSync}</span>
          </p>
          <p
            id="results-count-text"
            aria-live="polite"
            className="font-label text-label-md text-light-on-surface-variant"
          >
            Showing {filteredItems.length} of {items.length} items
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          <aside className="lg:col-span-3 bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-md flex flex-col gap-gutter-lg">
            <div>
              <h2 className="font-label text-label-md text-light-on-surface-variant mb-gutter-sm">
                Categories
              </h2>
              <div className="flex flex-col gap-gutter-xs">
                {categories.map((category) => {
                  const isActive = category.value === activeCategory;
                  return (
                    <button
                      key={category.value}
                      type="button"
                      onClick={() => setActiveCategory(category.value)}
                      aria-pressed={isActive}
                      className={`cat-btn flex items-center justify-between px-gutter-sm py-gutter-sm rounded font-label text-label-lg text-left ${
                        isActive
                          ? 'bg-light-surface-container text-light-primary'
                          : 'text-light-on-surface-variant hover:bg-light-surface-container-low'
                      }`}
                    >
                      <span>{category.label}</span>
                      <span
                        className={`inline-flex items-center justify-center min-w-[24px] px-gutter-sm py-gutter-xs rounded-full font-mono text-mono-sm tabular-nums ${
                          isActive
                            ? 'bg-light-primary text-light-on-primary'
                            : 'bg-light-surface-container-high text-light-on-surface-variant'
                        }`}
                      >
                        {categoryCounts[category.value] ?? 0}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-light-outline-variant pt-gutter-md">
              <h2 className="font-label text-label-md text-light-on-surface-variant mb-gutter-sm">
                Expiry &amp; Availability
              </h2>
              <div className="flex flex-col gap-gutter-xs">
                {statusFilters.map((filter) => (
                  <label
                    key={filter.value}
                    className="flex items-center gap-gutter-sm font-body text-body-md text-light-on-surface cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="status-filter"
                      value={filter.value}
                      checked={activeStatus === filter.value}
                      onChange={() => setActiveStatus(filter.value)}
                      className="text-light-primary focus:ring-light-primary"
                    />
                    <span>{filter.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          <div className="lg:col-span-9 flex flex-col gap-gutter-md">
            <div className="flex flex-col sm:flex-row gap-gutter-sm">
              <div className="relative flex-1 flex items-center">
                <Icon
                  name="search"
                  className="text-light-on-surface-variant text-[20px] absolute left-3 pointer-events-none"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Filter by name, company, or batch ID..."
                  aria-label="Filter stock table"
                  className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest pl-10 pr-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                />
              </div>

              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                aria-label="Sort stock items"
                className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>

              <div
                className="inline-flex rounded border border-light-outline-variant bg-light-surface-container-lowest p-gutter-xs shrink-0"
                role="group"
                aria-label="Layout view"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('cards')}
                  aria-pressed={viewMode === 'cards'}
                  className={viewButtonClass(viewMode === 'cards')}
                >
                  <Icon name="grid_view" className="text-[16px]" />
                  <span>Cards</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('table')}
                  aria-pressed={viewMode === 'table'}
                  className={viewButtonClass(viewMode === 'table')}
                >
                  <Icon name="table_rows" className="text-[16px]" />
                  <span>Table</span>
                </button>
              </div>
            </div>

            {filteredItems.length === 0 ? (
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-xl text-center font-body text-body-md text-light-on-surface-variant">
                No stock items match your current filter.
              </div>
            ) : viewMode === 'cards' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter-md items-stretch">
                {filteredItems.map((item) => (
                  <article
                    key={item.id}
                    className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-md flex flex-col justify-between gap-gutter-md"
                  >
                    <div className="flex flex-col gap-gutter-sm">
                      <div className="flex items-center justify-between gap-gutter-xs">
                        <span className="font-label text-label-sm text-light-primary">
                          {item.category}
                        </span>
                        <StatusBadge status={item.status} />
                      </div>
                      <div className="overflow-hidden rounded border border-light-outline-variant bg-light-surface-container-low">
                        <img
                          src={itemImage}
                          alt={item.name}
                          className="w-full h-28 object-cover"
                          loading="lazy"
                        />
                      </div>
                      <div>
                        <h3 className="font-title text-title-md text-light-on-surface">{item.name}</h3>
                        <p className="font-body text-body-md text-light-on-surface-variant">
                          {item.company}
                        </p>
                      </div>
                      <div className="grid grid-cols-2 gap-gutter-sm bg-light-surface border border-light-outline-variant rounded p-gutter-sm">
                        <div>
                          <p className="font-label text-label-sm text-light-on-surface-variant">
                            Mfg. Date
                          </p>
                          <p className="font-mono text-mono-sm tabular-nums text-light-on-surface">
                            {item.mfg}
                          </p>
                        </div>
                        <div>
                          <p className="font-label text-label-sm text-light-on-surface-variant">
                            Exp. Date
                          </p>
                          <p className="font-mono text-mono-sm tabular-nums text-light-on-surface">
                            {item.exp}
                          </p>
                        </div>
                        {isStaffMode && (
                          <>
                            <div>
                              <p className="font-label text-label-sm text-light-on-surface-variant">
                                Batch
                              </p>
                              <p className="font-mono text-mono-sm text-light-on-surface">
                                {item.batch}
                              </p>
                            </div>
                            <div>
                              <p className="font-label text-label-sm text-light-on-surface-variant">
                                In Stock
                              </p>
                              <p className="font-mono text-mono-sm tabular-nums text-light-primary">
                                {item.qty} units
                              </p>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                    <footer className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-xs">
                      <span className="font-body text-body-md text-light-on-surface-variant">
                        {item.storage}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedId(item.id)}
                        className="font-label text-label-md text-light-primary hover:underline shrink-0"
                      >
                        Inspect Batch
                      </button>
                    </footer>
                  </article>
                ))}
              </div>
            ) : (
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded overflow-x-auto">
                <table className="w-full min-w-[760px] text-left border-collapse">
                  <thead className="bg-light-surface-container border-b border-light-outline-variant">
                    <tr>
                      <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                        Item &amp; Category
                      </th>
                      <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                        Company
                      </th>
                      <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                        Mfg. Date
                      </th>
                      <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                        Exp. Date
                      </th>
                      {isStaffMode && (
                        <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                          Batch / Qty
                        </th>
                      )}
                      <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant">
                        Status
                      </th>
                      <th scope="col" className="px-gutter-md py-gutter-sm font-label text-label-md text-light-on-surface-variant text-right">
                        Batch
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant">
                    {filteredItems.map((item) => (
                      <tr
                        key={item.id}
                        className="hover:bg-light-surface-container-low transition-colors duration-state-change"
                      >
                        <td className="px-gutter-md py-gutter-sm">
                          <div className="font-title text-title-md text-light-on-surface">
                            {item.name}
                          </div>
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
                        {isStaffMode && (
                          <td className="px-gutter-md py-gutter-sm">
                            <div className="font-mono text-mono-sm text-light-on-surface">
                              {item.batch}
                            </div>
                            <div className="font-mono text-mono-sm tabular-nums text-light-primary">
                              {item.qty} units
                            </div>
                          </td>
                        )}
                        <td className="px-gutter-md py-gutter-sm">
                          <StatusBadge status={item.status} />
                        </td>
                        <td className="px-gutter-md py-gutter-sm text-right">
                          <button
                            type="button"
                            onClick={() => setSelectedId(item.id)}
                            className="font-label text-label-md text-light-primary hover:underline"
                          >
                            Inspect
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      <BatchDrawer
        item={selectedItem}
        onClose={() => setSelectedId(null)}
        onRestock={handleRestock}
      />
    </div>
  );
}