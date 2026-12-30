import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon';

const inquiryTypes = [
  'Reserve In-Stock Medicine',
  'Verify Vaccine Availability',
  'Clinic / Hospital Bulk Order',
  'General Pharmacist Question',
];

export default function Contact() {
  const formRef = useRef(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    formRef.current?.reset();
  };

  return (
    <div className="py-section px-gutter-md md:px-gutter-lg">
      <div className="max-w-7xl mx-auto flex flex-col gap-gutter-xl">
        <div>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface">
            Contact Evergreen Medical
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
            Reach our licensed pharmacist desk to reserve in-stock medication, confirm vaccine
            appointments, or coordinate clinic bulk orders.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-start gap-gutter-sm">
                <Icon name="location_on" className="text-light-primary text-[24px]" />
                <div>
                  <h2 className="font-title text-title-md text-light-on-surface">Store Location</h2>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    420 Meadowbrook Ave, Suite 100, Medical District
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-gutter-sm">
                <Icon name="schedule" className="text-light-primary text-[24px]" />
                <div>
                  <h2 className="font-title text-title-md text-light-on-surface">Operating Hours</h2>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Mon–Sat: 8:00 AM – 10:00 PM
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Sunday: 9:00 AM – 6:00 PM
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-gutter-sm">
                <Icon name="call" className="text-light-primary text-[24px]" />
                <div>
                  <h2 className="font-title text-title-md text-light-on-surface">Pharmacist Hotline</h2>
                  <p className="font-mono text-mono-md tabular-nums text-light-on-surface">
                    (555) 234-8910
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    pharmacist@evergreenmedical.org
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-light-surface-container-low border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-xs">
              <h2 className="font-title text-title-md text-light-on-surface">
                Need Immediate Stock Confirmation?
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                View real-time batch availability and expiry dates directly on our Stock page before
                calling.
              </p>
              <Link
                to="/stock"
                className="font-label text-label-lg text-light-primary hover:underline pt-gutter-xs inline-flex items-center gap-gutter-xs"
              >
                <span>Open Live Stock</span>
                <Icon name="arrow_forward" className="text-[18px]" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg">
            <h2 className="font-headline text-headline-md text-light-on-surface mb-gutter-md">
              Send a Stock Inquiry or Reservation
            </h2>

            <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">Full name</span>
                  <input
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Dr. Aarav Patel"
                    className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">Phone or email</span>
                  <input
                    type="text"
                    required
                    placeholder="(555) 019-2834"
                    className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">Inquiry type</span>
                  <select className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none">
                    {inquiryTypes.map((type) => (
                      <option key={type}>{type}</option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    Medicine or item name
                  </span>
                  <input
                    type="text"
                    placeholder="e.g., Amoxicillin 500mg"
                    className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  Message &amp; prescription notes
                </span>
                <textarea
                  rows="4"
                  required
                  placeholder="Include preferred pickup time or quantity needed..."
                  className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Typical pharmacist response within 15 minutes during store hours.
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-[40px] rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change"
                >
                  Send Inquiry
                </button>
              </div>
            </form>

            <div
              role="status"
              aria-live="polite"
              hidden={!submitted}
              className="mt-gutter-md rounded border border-light-outline-variant bg-success-container text-on-success-container p-gutter-md flex items-center gap-gutter-sm"
            >
              <Icon name="check_circle" className="text-[20px]" />
              <p className="font-body text-body-md">
                Inquiry received by the Evergreen Medical pharmacist desk. We will confirm your stock
                shortly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}