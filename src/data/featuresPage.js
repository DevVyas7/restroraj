export const featureGroups = [
  { id: 'tables-orders', label: 'Tables & Orders' },
  { id: 'qr-ordering', label: 'QR Menu' },
  { id: 'kitchen-management', label: 'Kitchen' },
  { id: 'billing-payments', label: 'Billing' },
  { id: 'khata-loyalty', label: 'Khata & Loyalty' },
  { id: 'menu-management', label: 'Menu' },
  { id: 'stock-purchases', label: 'Stock & Purchases' },
  { id: 'staff-management', label: 'Staff' },
  { id: 'bulk-tiffin', label: 'Bulk & Tiffin' },
  { id: 'reports-control', label: 'Reports & Control' },
  { id: 'multi-branch', label: 'Multi-Branch' },
];

export const tablesPoints = [
  {
    title: 'Live floor statuses',
    text: 'See every table across six states: free, running, food ready, bill printed, help called, and reserved.',
  },
  {
    title: 'Dine-in, takeaway and delivery',
    text: 'Take orders for every service type with fixed or per-km delivery charges.',
  },
  {
    title: 'Merge, split and reservations',
    text: 'Merge or split tables with a clear preview and undo, and manage upcoming reservations.',
  },
  {
    title: 'Fast initials search & tokens',
    text: 'Type initials like "pbm" to find Paneer Butter Masala. Add sizes, add-ons, kitchen notes, or QSR counter tokens.',
  },
];

export const qrPoints = [
  {
    title: 'Table & counter QR codes',
    text: 'Print a unique QR code for each table plus one for the counter using ready-made designs.',
  },
  {
    title: 'Browser-based, no app or login',
    text: 'Guests scan the code and your menu opens directly in their phone browser to order, call staff, or ask to pay.',
  },
  {
    title: 'Helper routing with fallback',
    text: 'Each order goes to one helper first, and moves to the next one if nobody responds.',
  },
  {
    title: 'Staff confirmation first',
    text: 'Your team confirms every QR order before it is forwarded to the kitchen.',
  },
];

export const kitchenPoints = [
  {
    title: 'Coloured by waiting time',
    text: 'Spot delayed tickets fast on a kitchen screen colour-coded by how long orders have been waiting.',
  },
  {
    title: 'One list of everything to cook',
    text: 'Give chefs a combined view of pending items across active tickets without flipping through slips.',
  },
  {
    title: 'KOT printing & ready alerts',
    text: 'Print KOTs directly and notify the assigned helper when food is ready for pickup.',
  },
];

export const billingPoints = [
  {
    title: 'GST bills with CGST & SGST',
    text: 'Print clear itemized bills showing CGST and SGST breakdowns alongside discounts and totals.',
  },
  {
    title: 'Cash, UPI, card, split & part',
    text: 'Record cash, UPI, and card payments, including split payments and part payments, plus a UPI QR code on the bill.',
  },
  {
    title: 'Thermal and A4 printing',
    text: 'Supports 80 mm and 56/58 mm thermal printers (Bluetooth on Android, installed printers on Windows) and A4.',
  },
  {
    title: 'WhatsApp PDF sharing',
    text: 'Send bill PDFs on WhatsApp from the restaurant’s own number (requires a Windows PC linked to it).',
  },
];

export const khataPoints = [
  {
    title: 'Credit ledger & ageing',
    text: 'Keep credit customers organized with running ledger balances, payment reminders, and ageing breakdowns.',
  },
  {
    title: 'Customer history & dates',
    text: 'Track past visits alongside birthdays and anniversaries so regulars feel remembered.',
  },
  {
    title: 'Coupons, happy hours & loyalty',
    text: 'Run coupons, happy-hour rules, loyalty points, and automatic wishes and offers.',
  },
];

export const menuPoints = [
  {
    title: 'Photo import in 3 languages',
    text: 'Upload a menu photo in Gujarati, Hindi, or English and review every extracted item before saving.',
  },
  {
    title: 'Dietary marks & tags',
    text: 'Label dishes with veg, non-veg, or egg marks plus tags such as Jain, Vegan, and Bestseller.',
  },
  {
    title: 'Bulk price updates with undo',
    text: 'Adjust many prices at once—immediately or at a scheduled time—with undo support.',
  },
];

export const stockPoints = [
  {
    title: 'Recipe-based stock reduction',
    text: 'Ingredients go down by recipe with each sale, backed by low-stock alerts before you run short.',
  },
  {
    title: 'Purchases from supplier bill photo',
    text: 'Fill in purchase entries from a photo of the supplier’s bill to save manual typing.',
  },
  {
    title: 'Suppliers & purchase orders',
    text: 'Manage supplier dues, returns, account statements, and purchase orders in one place.',
  },
  {
    title: 'AI recipe suggestions',
    text: 'Available as a paid add-on to help draft ingredient recipes faster.',
    badge: 'Paid add-on',
  },
];

export const staffPoints = [
  {
    title: 'Attendance, salary & payslips',
    text: 'Keep attendance, monthly salary calculations, advances, and payslips organized together.',
  },
  {
    title: 'Shifts, swaps, leave & overtime',
    text: 'Handle shifts, shift swaps, time off requests, time clock logs, and overtime records.',
  },
  {
    title: 'Tasks & staff meals',
    text: 'Assign daily operational tasks and log owner and staff food entries cleanly.',
  },
];

export const bulkTiffinPoints = [
  {
    title: 'Parties & events workflow',
    text: 'Create event quotations, record advance payments, generate kitchen lists, and issue the final bill.',
  },
  {
    title: 'Tiffin customers & plans',
    text: 'Manage regular tiffin customers, meal plans, and separate lunch and dinner dispatch lists.',
  },
];

export const controlPoints = [
  {
    title: '19 built-in business reports',
    text: 'Covers sales, best sellers, staff, cancellations, expenses, stock, and more—exportable to PDF or Excel.',
  },
  {
    title: 'Day close & blind stock count',
    text: 'Close each day with counted cash reconciliation and a blind stock count to spot shortages.',
  },
  {
    title: 'Permissions, logs & 2-step login',
    text: 'Job-based permissions (helpers can take orders without seeing prices), activity logs, and two-step login.',
  },
  {
    title: 'Encrypted device storage',
    text: 'Operational data stored locally on the device is encrypted.',
  },
];

export const branchPoints = [
  {
    title: 'Separate operations per outlet',
    text: 'Each branch keeps its own staff, stock, and bills so records never mix across locations.',
  },
  {
    title: 'One login for the owner',
    text: 'Switch between branches or review them side by side from a single owner account (branch count depends on plan).',
  },
  {
    title: 'Job-based access everywhere',
    text: 'Staff only see what their role needs—keeping sales totals and settings restricted to authorized roles.',
  },
];
