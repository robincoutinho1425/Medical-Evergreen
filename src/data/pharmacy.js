export const pharmacy = {
  name: 'Evergreen Medical',
  licenceNumber: '[LICENCE NUMBER]',
  address: '420 Meadowbrook Ave, Suite 100, Medical District',
  phone: '(555) 234-8910',
  whatsapp: '5552348910',
  email: 'pharmacist@evergreenmedical.org',
  openingTimes: 'Mon–Sat 8:00 AM – 10:00 PM · Sunday 9:00 AM – 6:00 PM',
  lastUpdated: '30 December 2026',
  heroImage:
    'https://lh3.googleusercontent.com/aida/ALJJyrAiHXrKB3DV1hekaKVvfdDaUj3TVOXezJlOsK4zzyxCcTTx-BWiErPt_vSZiGR-RtxQ0eBX1aXEG1ZvuUWr7m3NR94t1WZ22N--N9V0FoSC65ujb-1qhzKz7HbusjjjDz0MFEdYZg7pZ_8O3AVoCr8_Xnc8JonnDd3U0EKvfDbayYeHDCPvWF5Sd8X1elh4_Ks3Qz_euNWyuv-7akuowThtEWC_LGQiq-QW91ntJShjhgt9BVeCZlX1',
  pharmacist: {
    name: '[PHARMACIST NAME]',
    qualification: '[QUALIFICATION]',
    registrationNumber: '[REGISTRATION NUMBER]',
    pharmacyCouncil: '[PHARMACY COUNCIL]',
    photo:
      'https://lh3.googleusercontent.com/aida/ALJJyrAObQAp0-FBVOk8pwIet33xNueXyj3NqXUO4ZUpon8ImO2Xc3GptBIBkhMpQPcMpOVgDgQX6yXcy6o44AjIkF5BRgStQbCOEAExqjcEMtBnYRYD6gYqHp_utkeCiUL_Hge5-G9uarRQcKODYUWHlxBy8Udz7GzkDFncjIupjprFyRHuqMrjapkRMpvLgGyH59O7BAFcCcVPXoHrPk9n5qAf9S_GPI4ukvmnbKpRJn9uoHoHmTngwo1oIAP6',
  },
  licences: [
    {
      number: '[LICENCE NUMBER]',
      holder: '[LICENCE HOLDER]',
      type: '[LICENCE TYPE]',
      issueDate: '[ISSUE DATE]',
      validUntil: '[VALID UNTIL DATE]',
    },
  ],
  categories: [
    { value: 'Medicines', label: 'Medicines & Syrups', text: 'Liquid formulations, antibiotics, and prescription therapeutics.' },
    { value: 'Vaccines', label: 'Vaccines & Cold-Chain', text: '2°C–8°C temperature-logged immunization vials and boosters.' },
    { value: 'Tablets', label: 'Tablets & Capsules', text: 'Oral prescription and OTC strips with verified batch dates.' },
    { value: 'Supplies', label: 'Medical Supplies', text: 'Diagnostics, sterile consumables, and clinical care kits.' },
  ],
  prices: [
    { name: '[MEDICINE NAME]', strengthPack: '[STRENGTH/PACK]', company: '[COMPANY]', price: '[PRICE]' },
    { name: '[MEDICINE NAME]', strengthPack: '[STRENGTH/PACK]', company: '[COMPANY]', price: '[PRICE]' },
    { name: '[MEDICINE NAME]', strengthPack: '[STRENGTH/PACK]', company: '[COMPANY]', price: '[PRICE]' },
  ],
};

export const isExpired = (validUntil) => {
  if (!validUntil || validUntil.startsWith('[')) return false;
  const date = new Date(validUntil);
  return !isNaN(date.getTime()) && date < new Date();
};

export const formatStatus = (validUntil) => (isExpired(validUntil) ? 'Expired' : validUntil || '[VALID UNTIL DATE]');
