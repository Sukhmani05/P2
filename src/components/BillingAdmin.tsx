// import React from 'react';
import { MailIcon, CreditCardIcon, BuildingIcon, BellIcon } from 'lucide-react';
export const BillingAdmin = () => {
  const adminSections = [{
    title: 'Email Management',
    description: 'Keep your billing contacts up to date. Add primary and secondary emails to never miss important updates.',
    icon: <MailIcon size={24} className="text-[#29A8FF]" />,
    action: 'Manage Emails'
  }, {
    title: 'Payment Methods',
    description: 'Securely add or remove credit cards, ACH transfers, and wire transfer options. Set a backup payment method for uninterrupted service.',
    icon: <CreditCardIcon size={24} className="text-[#29A8FF]" />,
    action: 'Manage Payments'
  }, {
    title: 'Billing Address & Tax Info',
    description: 'Easily update your company details, addresses, and tax IDs for compliance-ready invoices.',
    icon: <BuildingIcon size={24} className="text-[#29A8FF]" />,
    action: 'Update Info'
  }, {
    title: 'Notification Settings',
    description: 'Control when and how you receive billing alerts, payment reminders, and renewal notifications.',
    icon: <BellIcon size={24} className="text-[#29A8FF]" />,
    action: 'Set Preferences'
  }];
  return <section className="bg-[#12121E] rounded-lg shadow-xl p-8 mb-6 border border-gray-800">
      <h2 className="text-2xl font-bold text-white mb-6">
        Billing Administration
      </h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {adminSections.map((section, index) => <div key={index} className="bg-[#1A1A2E] border border-gray-800 rounded-lg p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start mb-4">
              <div className="bg-[#0A0A12] p-3 rounded-full mr-4">
                {section.icon}
              </div>
              <div>
                <h3 className="font-semibold text-lg text-white mb-2">
                  {section.title}
                </h3>
                <p className="text-gray-300 mb-4">{section.description}</p>
                <button className="px-4 py-2 text-sm font-medium gradient-bg text-white rounded-md hover:opacity-90 transition-opacity">
                  {section.action}
                </button>
              </div>
            </div>
          </div>)}
      </div>
    </section>;
};