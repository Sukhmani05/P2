// import React from 'react';
import { AlertTriangleIcon, ClockIcon, CreditCardIcon, ShieldIcon, BellRingIcon, PowerIcon } from 'lucide-react';
export const EdgeCaseHandling = () => {
  const protectionFeatures = [{
    title: 'Failed Payments',
    description: 'Automatic retries and instant notifications keep you in control.',
    icon: <AlertTriangleIcon size={24} className="text-amber-400" />
  }, {
    title: 'Card Expiry',
    description: "We'll remind you ahead of time to update your payment details.",
    icon: <CreditCardIcon size={24} className="text-[#29A8FF]" />
  }, {
    title: 'Insufficient Funds',
    description: 'Smart retry scheduling ensures minimal disruption.',
    icon: <AlertTriangleIcon size={24} className="text-red-400" />
  }, {
    title: 'Grace Periods',
    description: 'Each module has its own grace logic so you can resolve issues before service interruption.',
    icon: <ClockIcon size={24} className="text-green-400" />
  }, {
    title: 'Dunning Management',
    description: 'Friendly reminders via email guide you back on track.',
    icon: <BellRingIcon size={24} className="text-purple-400" />
  }, {
    title: 'Service Suspension',
    description: 'Clear notifications and a smooth restore process when payments are resolved.',
    icon: <PowerIcon size={24} className="text-gray-400" />
  }];
  return <section className="bg-[#12121E] rounded-lg shadow-xl p-8 mb-6 border border-gray-800">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">
            Smart Billing Protection
          </h2>
          <p className="text-gray-300">
            Intelligent safeguards to ensure uninterrupted service.
          </p>
        </div>
        <div className="gradient-bg p-3 rounded-full">
          <ShieldIcon size={24} className="text-white" />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {protectionFeatures.map((feature, index) => <div key={index} className="bg-[#1A1A2E] border border-gray-800 rounded-lg p-5 hover:shadow-lg transition-shadow">
            <div className="flex items-center mb-4">
              <div className="p-2 rounded-full mr-3 bg-[#0A0A12]">
                {feature.icon}
              </div>
              <h3 className="font-semibold text-white">{feature.title}</h3>
            </div>
            <p className="text-gray-300 text-sm">{feature.description}</p>
          </div>)}
      </div>
    </section>;
};