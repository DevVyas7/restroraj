import React from 'react';
import { BusinessStoryTemplate } from '../components/shared/BusinessStoryTemplate';
import {
  ArtTableGuests,
  ArtChefCooking,
  ArtBillPaid,
  ArtMergeSplitTables,
  ArtQRWaiterConfirm,
  ArtCombinedCookList,
  ArtSplitBillPay,
} from '../components/objects/SimpleStoryScenes';

export function Restaurants() {
  return (
    <BusinessStoryTemplate
      titleMeta="RestroRaj for Restaurants | Tables, KOT, Reservations & QR Menu"
      descMeta="Simple restaurant billing software for tables, splitting/merging tables, reservations, guest QR ordering, kitchen slips (KOT), and split GST bills."
      eyebrow="For Restaurants"
      headline="Every table and kitchen slip, under control."
      subtitle="See free tables, let guests order from their phone, send slips to the kitchen, and print GST bills fast."
      heroSteps={[
        { short: 'Table', caption: 'Guests order at Table 4 (or scan QR)', art: <ArtTableGuests /> },
        { short: 'Kitchen', caption: 'Chef sees slip & cooks on time', art: <ArtChefCooking /> },
        { short: 'Bill', caption: 'GST bill printed & paid by Cash/UPI', art: <ArtBillPaid /> },
      ]}
      sectionHeading="Built for dine-in service from seating to bill."
      sectionSubtitle="Your floor, guest QR, kitchen slips, and table billing stay connected without shouting across the pass."
      flowSteps={['Tables & QR', 'Waiter Confirms', 'Kitchen KOT', 'Split GST Bill']}
      cards={[
        {
          title: 'Tables, merge, split & bookings',
          desc: 'Captains and cashiers see the exact same live floor before sending orders to the kitchen.',
          art: <ArtMergeSplitTables />,
          bullets: [
            'Free, running, ready, bill printed, help & reserved states',
            'Merge or split tables with preview and undo',
            'Advance table reservations',
            'Quick dish search finds items in seconds',
          ],
        },
        {
          title: 'Guest QR & waiter routing',
          desc: 'Table QR requests go to a waiter first so your staff confirm orders before cooking starts.',
          art: <ArtQRWaiterConfirm />,
          bullets: [
            'Printed QR code per table in ready-made designs',
            'Menu opens in browser with no app or login',
            'Guests can order, call staff, or ask to pay',
            'Routes to next helper if nobody answers',
          ],
        },
        {
          title: 'Kitchen screen & KOT slips',
          desc: 'Confirmed orders appear in one cook list so nothing gets missed between floor and kitchen.',
          art: <ArtCombinedCookList />,
          bullets: [
            'Kitchen screen coloured by waiting time',
            'One combined list of dishes still to cook',
            'Thermal KOT printing (80mm / 58mm)',
            'Helper alerted when food is ready',
          ],
        },
        {
          title: 'GST bills & split table pay',
          desc: 'Table orders turn straight into itemised GST bills with Cash, UPI, or Card options.',
          art: <ArtSplitBillPay />,
          bullets: [
            'GST bills showing CGST and SGST',
            'UPI QR code printed right on the bill',
            'Split and part payments per table',
            'Thermal, A4 & WhatsApp PDF* sharing',
          ],
        },
      ]}
      footnote="*WhatsApp PDF bill sending requires a Windows PC linked to the restaurant’s own number."
      ctaTitle="See RestroRaj with your own restaurant menu."
    />
  );
}
