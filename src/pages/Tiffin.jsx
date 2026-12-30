import React from 'react';
import { BusinessStoryTemplate } from '../components/shared/BusinessStoryTemplate';
import {
  ArtTiffinDabba,
  ArtDeliveryScooter,
  ArtKhataLedger,
  ArtTiffinPlans,
  ArtLunchDinnerSheets,
  ArtKhataReminder,
  ArtStockJarsMini,
} from '../components/objects/SimpleStoryScenes';

export function Tiffin() {
  return (
    <BusinessStoryTemplate
      titleMeta="RestroRaj for Tiffin Services | Plans, Lunch & Dinner Lists & Khata"
      descMeta="Simple tiffin service software for customer plans, separate lunch and dinner lists, fixed or per-km delivery charges, and monthly Khata."
      eyebrow="For Tiffin Services"
      headline="Every tiffin packed. Every rupee noted."
      subtitle="Keep customer meal plans, separate Lunch and Dinner lists, delivery charges, and monthly Khata in one place."
      heroSteps={[
        { short: 'Lunch', caption: 'Pack 24 Lunch tiffins from list', art: <ArtTiffinDabba /> },
        { short: 'Delivery', caption: 'Add fixed or per-km delivery charge', art: <ArtDeliveryScooter /> },
        { short: 'Khata', caption: 'Update monthly Khata & send reminder', art: <ArtKhataLedger /> },
      ]}
      sectionHeading="Built for daily tiffin and meal subscriptions."
      sectionSubtitle="Customer meal plans feed into separate morning and evening lists, delivery charges, and monthly Khata balances."
      flowSteps={['Meal Plans', 'Lunch & Dinner Lists', 'Delivery Fees', 'Monthly Khata']}
      cards={[
        {
          title: 'Tiffin customers & meal plans',
          desc: 'Keep every regular customer’s plan and food notes organised instead of paper registers.',
          art: <ArtTiffinPlans />,
          bullets: [
            'Save tiffin customers with active plans',
            'Keep spice & roti notes per customer',
            'Works offline for daily tiffin entries',
            'Handles party & event bulk quotes too',
          ],
        },
        {
          title: 'Separate Lunch & Dinner lists',
          desc: 'Generate clean morning and evening kitchen sheets so nothing mixes between sessions.',
          art: <ArtLunchDinnerSheets />,
          bullets: [
            'Dedicated Lunch dispatch sheet',
            'Dedicated Dinner dispatch sheet',
            'Fixed or per-kilometre delivery charges',
            'Thermal & A4 list printing',
          ],
        },
        {
          title: 'Khata dues & gentle reminders',
          desc: 'Unpaid tiffin bills flow into each customer’s ledger with clear overdue days.',
          art: <ArtKhataReminder />,
          bullets: [
            'Customer Khata ledger & balance ageing',
            'Send payment reminders cleanly',
            'Record Cash or UPI part payments',
            'GST bills with CGST & SGST when needed',
          ],
        },
        {
          title: 'Daily kitchen raw materials',
          desc: 'Track atta, paneer, and oil automatically as tiffin meals are prepared and billed.',
          art: <ArtStockJarsMini />,
          bullets: [
            'Recipe-based stock reduction',
            'Low-stock alerts before morning prep',
            'Add purchases from supplier bill photo',
            'Supplier dues, returns & POs',
          ],
        },
      ]}
      ctaTitle="See RestroRaj for your tiffin service."
    />
  );
}
