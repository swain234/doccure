

export interface SidebarItem {
  title: string;
  icon?: string;
  path?: string;
  children?: SidebarItem[];
  isTitle?: boolean; // for menu-title spans
}

export const sidebarData: SidebarItem[] = [
  { title: 'Main', isTitle: true },
  { title: 'Dashboard', icon: 'fe fe-home', path: '/admin-dashboard' },
  { title: 'Appointments', icon: 'fe fe-layout', path: '/appointment-list' },
  { title: 'Specialities', icon: 'fe fe-users', path: '/specialities' },
  { title: 'Doctors', icon: 'fe fe-user-plus', path: '/doctor-list' },
  { title: 'Patients', icon: 'fe fe-user', path: '/patient-list' },
  { title: 'Reviews', icon: 'fe fe-star-o', path: '/reviews' },
  { title: 'Transactions', icon: 'fe fe-activity', path: '/transactions-list' },
  { title: 'Settings', icon: 'fe fe-vector', path: '/settings' },
  {
    title: 'Reports',
    icon: 'fe fe-document',
    children: [{ title: 'Invoice Reports', path: '/invoice-report' }],
  },
  { title: 'Pages', isTitle: true },
  { title: 'Profile', icon: 'fe fe-user-plus', path: '/profile' },
  {
    title: 'Authentication',
    icon: 'fe fe-document',
    children: [
      { title: 'Login', path: '/login' },
      { title: 'Register', path: '/register' },
      { title: 'Forgot Password', path: '/forgot-password' },
      { title: 'Lock Screen', path: '/lock-screen' },
    ],
  },
  {
    title: 'Error Pages',
    icon: 'fe fe-warning',
    children: [
      { title: '404 Error', path: '/error-404' },
      { title: '500 Error', path: '/error-500' },
    ],
  },
  { title: 'Blank Page', icon: 'fe fe-file', path: '/blank-page' },
  { title: 'UI Interface', isTitle: true },
  { title: 'Components', icon: 'fe fe-vector', path: '/components' },
  {
    title: 'Forms',
    icon: 'fe fe-layout',
    children: [
      { title: 'Basic Inputs', path: '/form-basic-inputs' },
      { title: 'Input Groups', path: '/form-input-groups' },
      { title: 'Horizontal Form', path: '/form-horizontal' },
      { title: 'Vertical Form', path: '/form-vertical' },
      { title: 'Form Mask', path: '/form-mask' },
      { title: 'Form Validation', path: '/form-validation' },
    ],
  },
  {
    title: 'Tables',
    icon: 'fe fe-table',
    children: [
      { title: 'Basic Tables', path: '/tables-basic' },
      { title: 'Data Table', path: '/data-tables' },
    ],
  },
];