import React from 'react';
import { BusinessStoryTemplate } from '../components/shared/BusinessStoryTemplate';
import {
  ArtMultiShops,
  ArtTableGuests,
  ArtBillPaid,
  ArtBranchSwitchCard,
  ArtBranchJars,
  ArtStaffRoleLock,
  ArtBranchReports,
} from '../components/objects/SimpleStoryScenes';

export function MultiBranch() {
  return (
    <BusinessStoryTemplate
      titleMeta="RestroRaj for Multi-Branch & Franchises | One Login Across Outlets"
      descMeta="Manage all restaurant branches from one owner login while keeping staff, stock, bills, and 19 reports separate for each outlet."
      eyebrow="For Multi-Branch & Franchises"
      headline="All your shops in one owner login."
      subtitle="Switch between branches or see them together, while each shop keeps its own staff, stock, and bills."
      heroSteps={[
        { short: 'Shops', caption: 'Each shop runs its own floor & stock', art: <ArtTableGuests /> },
        { short: 'Bills', caption: 'Separate GST bills at each counter', art: <ArtBillPaid /> },
        { short: '1 Login', caption: 'Owner sees all branches together ✓', art: <ArtMultiShops /> },
      ]}
      sectionHeading="Built for multi-branch and franchise owners."
      sectionSubtitle="Each outlet runs its own floor and stock while feeding clean, separate reports into your single login."
      flowSteps={['Switch Outlets', 'Separate Stock', 'Role Permissions', '19 Reports']}
      cards={[
        {
          title: 'Switch outlets or view together',
          desc: 'Jump from Main Shop to City Shop or check every outlet from one owner account.',
          art: <ArtBranchSwitchCard />,
          bullets: [
            'One login across all branches',
            'Switch between shops anytime',
            'Separate bills & Khata per outlet',
            'Branch count depends on selected plan',
          ],
        },
        {
          title: 'Separate stock per branch',
          desc: 'Main Shop and City Shop track their own recipes, jars, and suppliers, so nothing mixes.',
          art: <ArtBranchJars />,
          bullets: [
            'Separate inventory & recipes per shop',
            'Low-stock alerts for each outlet',
            'Supplier purchases & dues per branch',
            'Menu photo import & bulk price undo',
          ],
        },
        {
          title: 'Waiters can’t see owner sales',
          desc: 'Staff across outlets see only the screens and buttons their own job needs.',
          art: <ArtStaffRoleLock />,
          bullets: [
            'Job-based access permissions',
            'Separate staff attendance & shifts per shop',
            'Activity log tracks staff actions',
            'Two-step login & encrypted device data',
          ],
        },
        {
          title: '19 reports per outlet',
          desc: 'Export clean PDF and Excel sheets and check counted cash vs blind stock at closing.',
          art: <ArtBranchReports />,
          bullets: [
            'Sales, best sellers, expenses & stock reports',
            'Export clean PDF or Excel sheets',
            'Counted cash & blind stock day close',
            'Central owner visibility in one login',
          ],
        },
      ]}
      ctaTitle="See RestroRaj for all your branches."
    />
  );
}
