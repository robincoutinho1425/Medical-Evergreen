import Icon from '../components/Icon';
import SmartImage from '../components/SmartImage';

const standards = [
  {
    icon: 'ac_unit',
    title: '2°C–8°C Cold-Chain Logs',
    text: 'All vaccines and biologics are stored in dual-sensor medical refrigerators with continuous temperature audits.',
  },
  {
    icon: 'verified_user',
    title: 'Certified Manufacturers',
    text: 'Every tablet, syrup, and surgical supply is sourced directly from authorized pharmaceutical distributors.',
  },
];

const team = [
  {
    name: 'Dr. Elena Rostova, PharmD',
    role: 'Chief Pharmacist & Director',
    text: 'Oversees clinical dispensing, prescription counseling, and regulatory compliance. License #RPh-88210.',
  },
  {
    name: 'Marcus Vance, M.Pharm',
    role: 'Cold-Chain & Vaccine Lead',
    text: 'Manages immunization stock, insulin storage, and clinic bulk vaccine fulfillment. License #RPh-90432.',
  },
  {
    name: 'Priya Nair, CPhT',
    role: 'Inventory & FEFO Officer',
    text: 'Coordinates daily database stock synchronization, batch expiry audits, and supplier intake.',
  },
];

export default function About() {
  return (
    <>
      <section className="bg-light-surface-container-lowest border-b border-light-outline-variant py-section px-gutter-md md:px-gutter-lg">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-light-primary">
              Established 2014 · Licensed Community Pharmacy
            </span>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              Transparent Medicine Provenance &amp; Clinical Care
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
              Evergreen Medical was founded on a simple standard: patients and clinicians deserve
              direct visibility into what is on the shelf, who manufactured it, and when every batch
              expires.
            </p>
            <div className="grid grid-cols-2 gap-gutter-md pt-gutter-sm">
              <div className="border border-light-outline-variant rounded p-gutter-md bg-light-surface">
                <p className="font-mono text-title-lg tabular-nums text-light-primary">12+ Years</p>
                <p className="font-body text-body-md text-light-on-surface-variant">Serving Meadowbrook</p>
              </div>
              <div className="border border-light-outline-variant rounded p-gutter-md bg-light-surface">
                <p className="font-mono text-title-lg tabular-nums text-light-primary">FEFO Audit</p>
                <p className="font-body text-body-md text-light-on-surface-variant">Daily Batch Verification</p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="border border-light-outline-variant rounded overflow-hidden bg-light-surface-container-low">
              <SmartImage
                src="https://lh3.googleusercontent.com/aida/ALJJyrAObQAp0-FBVOk8pwIet33xNueXyj3NqXUO4ZUpon8ImO2Xc3GptBIBkhMpQPcMpOVgDgQX6yXcy6o44AjIkF5BRgStQbCOEAExqjcEMtBnYRYD6gYqHp_utkeCiUL_Hge5-G9uarRQcKODYUWHlxBy8Udz7GzkDFncjIupjprFyRHuqMrjapkRMpvLgGyH59O7BAFcCcVPXoHrPk9n5qAf9S_GPI4ukvmnbKpRJn9uoHoHmTngwo1oIAP6"
                fallback="/images/about-pharmacist.svg"
                alt="Evergreen Medical lead pharmacist verifying batch inventory on a digital tablet"
                className="w-full h-80 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-section px-gutter-md md:px-gutter-lg">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="border border-light-outline-variant rounded overflow-hidden bg-light-surface-container-low">
              <SmartImage
                src="https://lh3.googleusercontent.com/aida/ALJJyrBad865m4YcEseUkDLfek151hu2mOGGF1r_xMANJM-r3T2lvaNhqufAx08Gc6rgI0WX6uZldOcGA8dVMEe0pV2EY0IuozyKHocxpoTTuheeXU8R460Wm-DNe9h_5Agtw8NFIFe7DrLE4a3DL2oEIM-oK0ayf1TjSUzrgnvKqweJuG-yZt7D7me23F4phi9Bmg6-OvrQQuMk8tkgZhk6osciFXpSR33V3daF4aZoS0L0jdRc_2C-uG5kX53t7Xw"
                fallback="/images/cold-chain.svg"
                alt="Sterile cold-chain vaccine vials and medical supplies on a stainless steel counter"
                className="w-full h-72 object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col gap-gutter-lg">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              How We Manage Inventory Safety
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md items-stretch">
              {standards.map((standard) => (
                <article
                  key={standard.title}
                  className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-xs"
                >
                  <Icon name={standard.icon} className="text-light-primary text-[24px]" />
                  <h3 className="font-title text-title-md text-light-on-surface">{standard.title}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-balance">
                    {standard.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-section px-gutter-md md:px-gutter-lg">
        <div className="max-w-7xl mx-auto flex flex-col gap-gutter-lg">
          <h2 className="font-headline text-headline-md text-light-on-surface">Core Pharmacy Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {team.map((member) => (
              <article
                key={member.name}
                className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-xs"
              >
                <h3 className="font-title text-title-lg text-light-on-surface">{member.name}</h3>
                <p className="font-label text-label-md text-light-primary">{member.role}</p>
                <p className="font-body text-body-md text-light-on-surface-variant">{member.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}