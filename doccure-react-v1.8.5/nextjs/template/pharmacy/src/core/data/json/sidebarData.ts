

export interface SidebarItem {
  title: string;
  icon?: string;
  path?: string;
  children?: SidebarItem[];
  isTitle?: boolean; // for menu-title spans
}

export const sidebarData: SidebarItem[] = [
  { title: 'Main', isTitle: true },
  { title: 'Dashboard', icon: 'fe fe-home', path: '/pharmacy-dashboard' },
  {
    title: 'Products',
    icon: 'fe fe-document',
    children: [
      { title: 'Products', path: '/products' },
      { title: 'Add Product', path: '/add-product' },
      { title: 'Out-Stock', path: '/outstock' },
      { title: 'Expired', path: '/expired' },
    ],
  },
  { title: 'Categories', icon: 'fe fe-layout', path: '/categories' },
  {
    title: 'Purchase',
    icon: 'fe fe-star-o',
    children: [
      { title: 'Purchase', path: '/purchase' },
      { title: 'Add Purchase', path: '/add-purchase' },
      { title: 'Orders', path: '/order' },
    ],
  },
  { title: 'Sales', icon: 'fe fe-activity', path: '/sales' },
  {
    title: 'Supplier',
    icon: 'fe fe-user',
    children: [
      { title: 'Supplier', path: '/supplier' },
      { title: 'Add Supplier', path: '/add-supplier' },
    ],
  },
  { title: 'Transaction', icon: 'fe fe-table', path: '/transactions-list' },
  {
    title: 'Reports',
    icon: 'fe fe-document',
    children: [{ title: 'Invoice Reports', path: '/invoice-report' }],
  },
  { title: 'Pages', isTitle: true },
  { title: 'Profile', icon: 'fe fe-user-plus', path: '/profile' },
  { title: 'Settings', icon: 'fe fe-vector', path: '/settings' },
];