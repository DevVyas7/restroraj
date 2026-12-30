import React from 'react';
import { BusinessStoryTemplate } from '../components/shared/BusinessStoryTemplate';
import {
  ArtQSRCounter,
  ArtChefCooking,
  ArtTakeawayBag,
  ArtCounterQRStand,
  ArtTakeawayTableMatch,
  ArtWaitTimeTickets,
} from '../components/objects/SimpleStoryScenes';

export function QSR() {
  return (
    <BusinessStoryTemplate
      titleMeta="RestroRaj for QSR & Food Courts | Counter Tokens & Takeaway"
      descMeta="QSR and food court billing software with counter tokens, counter QR ordering, takeaway by table number, and kitchen waiting-time tracking."
      eyebrow="For QSR & Food Courts"
      headline="Keep the counter moving. No mixed-up parcels."
      subtitle="Give fast counter tokens, let guests scan the counter QR, and match every takeaway bag to a table number."
      heroSteps={[
        { short: 'Token', caption: 'Counter gives Token #101 fast', art: <ArtQSRCounter /> },
        { short: 'Kitchen', caption: 'Cooks see one list & ring when ready', art: <ArtChefCooking /> },
        { short: 'Parcel', caption: 'Takeaway matched to Table T4 ✓', art: <ArtTakeawayBag /> },
      ]}
      sectionHeading="Built for fast counters and food courts."
      sectionSubtitle="Counter tokens, QR orders, and table-tagged parcels stay lined up from the register to pickup."
      flowSteps={['Counter / QR', 'Token #101', 'Kitchen Timer', 'Table T4 Parcel']}
      cards={[
        {
          title: 'Counter QR (no app needed)',
          desc: 'Place a QR code at the counter so queued guests browse and order from their phone.',
          art: <ArtCounterQRStand />,
          bullets: [
            'Ready-made counter QR code printouts',
            'Opens in phone browser (no app/login)',
            'Guests can order, call staff, or ask to pay',
            'Staff confirm orders before kitchen gets it',
          ],
        },
        {
          title: 'Takeaway by table number',
          desc: 'Tag packed food-court parcels with the guest’s table number so handoffs stay unmistakable.',
          art: <ArtTakeawayTableMatch />,
          bullets: [
            'Match takeaway bags directly to table #',
            'Counter orders tracked with token numbers',
            'Quick dish search at the counter',
            'Daily counter billing works offline',
          ],
        },
        {
          title: 'Wait-time slips & ready alerts',
          desc: 'Spot slow counter tickets early and notify helpers the second an order hits the pass.',
          art: <ArtWaitTimeTickets />,
          bullets: [
            'Kitchen screen coloured by waiting time',
            'One combined list still to cook',
            'Instant 80mm / 58mm thermal KOT print',
            'Alerts helper when order is ready',
          ],
        },
      ]}
      ctaTitle="See RestroRaj for your QSR counter."
    />
  );
}
