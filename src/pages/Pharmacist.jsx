import { pharmacy } from '../data/pharmacy';
import SmartImage from '../components/SmartImage';

export default function Pharmacist() {
  return (
    <div className="bg-light-primary py-section px-gutter-md md:px-gutter-lg">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-5">
          <div className="border border-light-outline-variant rounded overflow-hidden bg-light-surface-container-low">
            <SmartImage
              src={pharmacy.pharmacist.photo}
              fallback="/images/about-pharmacist.svg"
              alt={`${pharmacy.pharmacist.name}, pharmacist`}
              className="w-full h-80 object-cover"
            />
          </div>
        </div>
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-primary">
            Responsible Pharmacist
          </h1>
          <div className="bg-light-primary-container border border-light-outline-variant rounded p-gutter-lg">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div>
                <p className="font-label text-label-sm text-light-on-primary-container">Name</p>
                <p className="font-title text-title-md text-light-on-primary">
                  {pharmacy.pharmacist.name}
                </p>
              </div>
              <div>
                <p className="font-label text-label-sm text-light-on-primary-container">Qualification</p>
                <p className="font-body text-body-md text-light-on-primary-container">
                  {pharmacy.pharmacist.qualification}
                </p>
              </div>
              <div>
                <p className="font-label text-label-sm text-light-on-primary-container">Registration Number</p>
                <p className="font-mono text-mono-sm text-light-on-primary">
                  {pharmacy.pharmacist.registrationNumber}
                </p>
              </div>
              <div>
                <p className="font-label text-label-sm text-light-on-primary-container">Pharmacy Council</p>
                <p className="font-body text-body-md text-light-on-primary-container">
                  {pharmacy.pharmacist.pharmacyCouncil}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
