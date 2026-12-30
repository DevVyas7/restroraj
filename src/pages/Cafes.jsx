import React from 'react';
import { BusinessStoryTemplate } from '../components/shared/BusinessStoryTemplate';
import {
  ArtCafeCoffee,
  ArtQSRCounter,
  ArtLoyaltyGift,
  ArtCafeBakerySearch,
  ArtDietaryMarks,
  ArtCafeBirthdayOffer,
  ArtMenuBookletMini,
} from '../components/objects/SimpleStoryScenes';

export function Cafes() {
  return (
    <BusinessStoryTemplate
      titleMeta="RestroRaj for Cafés | Fast Orders, Sizes, Loyalty & Coupons"
      descMeta="Café billing software for fast counter orders, cup sizes & add-ons, dietary marks, loyalty points, coupons, happy hours, and photo menu setup."
      eyebrow="For Cafés & Bakeries"
      headline="Fast coffee orders. Regulars who come back."
      subtitle="Take customised drink orders in seconds, call tokens cleanly, and reward repeat guests with points and coupons."
      heroSteps={[
        { short: 'Order', caption: 'Pick Large + Extra Shot in 2 taps', art: <ArtCafeCoffee /> },
        { short: 'Pickup', caption: 'Guest collects Token #18 at counter', art: <ArtQSRCounter /> },
        { short: 'Rewards', caption: 'Loyalty points & coupons added ✓', art: <ArtLoyaltyGift /> },
      ]}
      sectionHeading="Made for cafés, coffee bars, and bakeries."
      sectionSubtitle="Custom drink orders feed directly into pickup tokens, loyalty points, and repeat offers."
      flowSteps={['2-Letter Search', 'Sizes & Add-ons', 'Pickup Token', 'Points & Coupons']}
      cards={[
        {
          title: 'Quick drink search & queues',
          desc: 'Keep morning coffee queues moving with fast item search and optional counter tokens.',
          art: <ArtCafeBakerySearch />,
          bullets: [
            'Search menu by dish name (finds Cold Coffee fast)',
            'Dine-in, takeaway & delivery in one app',
            'Optional QSR pickup tokens at rush hour',
            'Daily billing keeps running without internet',
          ],
        },
        {
          title: 'Sizes, add-ons & food marks',
          desc: 'Baristas see exact cup sizes, milk or shot add-ons, and dietary marks on every ticket.',
          art: <ArtDietaryMarks />,
          bullets: [
            'Multiple drink & pastry sizes',
            'Add-ons and kitchen prep notes',
            'Veg, non-veg & egg dietary marks',
            'Jain, Vegan & Bestseller menu tags',
          ],
        },
        {
          title: 'Loyalty, coupons & wishes',
          desc: 'Every bill connects to the guest’s profile so points and offers bring regulars back.',
          art: <ArtCafeBirthdayOffer />,
          bullets: [
            'Customer history & Khata ledger together',
            'Loyalty points for regular visitors',
            'Coupons & afternoon happy hours',
            'Birthdays, anniversaries & auto-wishes',
          ],
        },
        {
          title: 'Photo menu & price updates',
          desc: 'Add bakery items from a menu photo and update seasonal prices together with undo.',
          art: <ArtMenuBookletMini />,
          bullets: [
            'Import menu from photo (Guj/Hin/Eng)',
            'Review every item before saving',
            'Bulk price changes with undo',
            'Schedule future price updates',
          ],
        },
      ]}
      ctaTitle="See RestroRaj with your own café menu."
    />
  );
}
