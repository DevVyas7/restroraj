// Placeholder FAQ items — replace with the exact approved questions from marketing/README.md.
export const faqs = [
  {
    id: 'offline-billing',
    question: 'Does RestroRaj keep working when the internet goes down?',
    answer:
      'Yes. Orders and billing continue working on your counter device when the internet stops. Pending changes wait locally and sync back when connectivity returns.',
  },
  {
    id: 'qr-ordering',
    question: 'How does QR ordering work for guests and staff?',
    answer:
      'Guests scan the table QR code and the menu opens directly in their phone browser—no app or login required. Guests can place orders, call staff, or ask for the bill. Each order goes to one helper first and moves to the next if nobody responds. Staff confirm the order before it reaches the kitchen.',
  },
  {
    id: 'gst-billing',
    question: 'Can RestroRaj create tax-formatted restaurant bills?',
    answer:
      'RestroRaj supports formatted bills with configurable tax lines (such as CGST and SGST) and payment mode records for your accounting records. Tax rules and compliance should always be confirmed with your accountant.',
  },
  {
    id: 'hardware',
    question: 'What devices and printers can I use with RestroRaj?',
    answer:
      'Exact supported devices, operating systems, and printer compatibility details will be confirmed during your demo walkthrough.',
  },
  {
    id: 'multi-branch',
    question: 'Can I manage more than one branch from one account?',
    answer:
      'Yes. Owners with multiple outlets can view branch sales, menus, and operations from one central management view.',
  },
  {
    id: 'demo-onboarding',
    question: 'How does the free demo work?',
    answer:
      'Book a free demo and the team will walk you through RestroRaj using your own menu structure so you can see how tables, kitchen, billing, stock, and khata fit your workflow.',
  },
];

export const homeFaqs = [
  {
    id: 'home-offline',
    question: 'Does it work without internet?',
    answer:
      'Yes, for daily work: orders, bills, printing, payments and khata. Some things need the internet, such as guest QR orders, merging tables, reservations, part payments, staff shifts and day close.',
  },
  {
    id: 'home-guest-app',
    question: 'Do guests need an app to order?',
    answer:
      "No. They scan the QR code and the menu opens in the phone's browser. They can browse and order right away without having to log in.",
  },
  {
    id: 'home-printers',
    question: 'Which printers work?',
    answer:
      '80 mm and 56/58 mm thermal printers: Bluetooth on Android, any installed printer on Windows.',
  },
  {
    id: 'home-branches',
    question: 'Can I run more than one branch?',
    answer:
      'Yes. Each branch is separate, and the owner can see them all together. The number depends on the plan.',
  },
  {
    id: 'home-staff-sales',
    question: 'Can staff see my sales?',
    answer: 'Only if their job allows it. Helpers take orders without seeing prices.',
  },
  {
    id: 'home-start',
    question: 'How do I start?',
    answer:
      'Book a demo. We create your account and give you an activation key. There is no public sign up.',
  },
  {
    id: 'home-bulk-orders',
    question: 'Can I handle bulk orders?',
    answer: 'Yes. Bulk orders can be handled in the app, including party and event orders.',
  },
];
