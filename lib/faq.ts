export type FaqCategory = 'All' | 'Plans & GST' | 'Setup & Data' | 'Patients & WhatsApp';

export interface FaqItem {
  q: string;
  a: string;
  category: Exclude<FaqCategory, 'All'>;
}

export const CATEGORIES: FaqCategory[] = [
  'All',
  'Plans & GST',
  'Setup & Data',
  'Patients & WhatsApp',
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: 'Is Svastha One software or an agency?',
    a: "Software. The product does the recurring work, so we don't need a person for each clinic. We do the setup for you.",
    category: 'Setup & Data',
  },
  {
    q: 'Do you take a commission on patients?',
    a: 'No. Never. You pay one flat monthly fee per branch.',
    category: 'Plans & GST',
  },
  {
    q: 'What happens to my existing data?',
    a: "We move what your old software lets us export, up to about 3,000 patients, free. Bigger or messier data is quoted separately. Some old software locks data in, so we confirm what's possible before we start.",
    category: 'Setup & Data',
  },
  {
    q: 'How do WhatsApp messages work, and what do they cost?',
    a: "Each branch includes 1,000 WhatsApp messages a month. After that, you pay a small per-message rate. Reminder-type messages are cheaper than promotional-type messages. We'll show the rates before you start.",
    category: 'Patients & WhatsApp',
  },
  {
    q: 'Does the receptionist give medical advice?',
    a: 'No. It answers timings, fees and bookings, and hands everything else to your staff.',
    category: 'Patients & WhatsApp',
  },
  {
    q: 'Can I cancel?',
    a: "There's a 3-month minimum. After that, cancel any time. If you pay yearly, you pay for 10 months and get 12.",
    category: 'Plans & GST',
  },
  {
    q: 'What is the founding clinic offer?',
    a: 'The first 10 clinics get a lower price on their first branch, locked for 12 months. We confirm availability when you send your plan.',
    category: 'Plans & GST',
  },
  {
    q: 'Is GST included?',
    a: 'Prices are shown before GST and with 18% GST, so you always see both.',
    category: 'Plans & GST',
  },
  {
    q: 'Can I use different plans for different branches?',
    a: 'Yes. Choose Core or Retain for each branch in the cart.',
    category: 'Plans & GST',
  },
  {
    q: "Is my patients' data safe?",
    a: "We collect only what's needed, ask for patient consent, store data securely, and let you download it.",
    category: 'Setup & Data',
  },
  {
    q: 'Can I try it first?',
    a: 'Yes. 14 days free, with sample data. We move your real data only after you decide to go ahead.',
    category: 'Setup & Data',
  },
];

