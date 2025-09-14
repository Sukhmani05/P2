// import React from 'react';
import { LayoutDashboardIcon, CreditCardIcon, CalendarIcon, SettingsIcon, FileTextIcon, ShieldIcon, BarChartIcon } from 'lucide-react';
interface SidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}
export const Sidebar = ({
  activeSection,
  setActiveSection
}: SidebarProps) => {
  const menuItems = [{
    id: 'dashboard',
    label: 'Dashboard',
    icon: <LayoutDashboardIcon size={20} />
  }, {
    id: 'subscriptions',
    label: 'Subscriptions',
    icon: <ShieldIcon size={20} />
  }, {
    id: 'calendar',
    label: 'Calendar',
    icon: <CalendarIcon size={20} />
  }, {
    id: 'billing',
    label: 'Billing Admin',
    icon: <SettingsIcon size={20} />
  }, {
    id: 'invoices',
    label: 'Invoices',
    icon: <FileTextIcon size={20} />
  }, {
    id: 'protection',
    label: 'Billing Protection',
    icon: <CreditCardIcon size={20} />
  }, {
    id: 'analytics',
    label: 'Analytics',
    icon: <BarChartIcon size={20} />
  }];
  return <div className="w-64 bg-[#12121E] shadow-xl h-screen fixed left-0 top-0 border-r border-gray-800">
      <div className="p-6">
        <h1 className="text-2xl font-bold gradient-text">osto</h1>
        <p className="text-sm text-gray-400 mt-1">Billing Platform</p>
      </div>
      <nav className="mt-6">
        <ul>
          {menuItems.map(item => <li key={item.id}>
              <button onClick={() => setActiveSection(item.id)} className={`flex items-center w-full px-6 py-3 text-left ${activeSection === item.id ? 'bg-[#1A1A2E] text-white gradient-border-right' : 'text-gray-400 hover:bg-[#1A1A2E] hover:text-white'}`}>
                <span className="mr-3">{item.icon}</span>
                {item.label}
              </button>
            </li>)}
        </ul>
      </nav>
    </div>;
};