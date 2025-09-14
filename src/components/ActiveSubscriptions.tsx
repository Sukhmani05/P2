// import React from 'react';
import { AlertCircleIcon, CheckCircleIcon, ClockIcon, RefreshCwIcon } from 'lucide-react';
export const ActiveSubscriptions = () => {
  const subscriptions = [{
    name: 'Cloud Security',
    status: 'Active',
    nextBilling: '15 Sep 2025',
    statusColor: 'green',
    action: null,
    icon: <CheckCircleIcon size={20} className="text-green-400" />
  }, {
    name: 'Endpoint Security',
    status: 'Grace Period',
    nextBilling: '',
    statusColor: 'yellow',
    action: 'Update Payment',
    icon: <ClockIcon size={20} className="text-yellow-400" />
  }, {
    name: 'Network Security',
    status: 'Payment Failed',
    nextBilling: '',
    statusColor: 'red',
    action: 'Retry Payment',
    icon: <AlertCircleIcon size={20} className="text-red-400" />
  }, {
    name: 'Compliance Support',
    status: 'Active',
    nextBilling: '28 Sep 2025',
    statusColor: 'green',
    action: null,
    icon: <CheckCircleIcon size={20} className="text-green-400" />
  }, {
    name: 'VAPT Services',
    status: 'Expired',
    nextBilling: '',
    statusColor: 'gray',
    action: 'Renew Now',
    icon: <RefreshCwIcon size={20} className="text-gray-400" />
  }];
  return <section className="bg-[#12121E] rounded-lg shadow-xl p-8 mb-6 border border-gray-800">
      <h2 className="text-2xl font-bold text-white mb-2">
        Your Active Modules
      </h2>
      <p className="text-gray-300 mb-6">
        Track the status of your Osto.one services in real-time. Stay on top of
        renewals, usage, and payments without hassle.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {subscriptions.map((sub, index) => <div key={index} className="bg-[#1A1A2E] border border-gray-800 rounded-lg p-5 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg text-white">{sub.name}</h3>
              {sub.icon}
            </div>
            <div className="mb-4">
              <div className="flex items-center mb-1">
                <span className="text-sm text-gray-400">Status:</span>
                <span className={`ml-2 text-sm font-medium text-${sub.statusColor}-400`}>
                  {sub.status}
                </span>
              </div>
              {sub.nextBilling && <div className="flex items-center">
                  <span className="text-sm text-gray-400">Next Billing:</span>
                  <span className="ml-2 text-sm text-gray-300">
                    {sub.nextBilling}
                  </span>
                </div>}
            </div>
            {sub.action && <button className={`w-full py-2 text-sm font-medium rounded-md ${sub.status === 'Expired' ? 'gradient-bg text-white hover:opacity-90' : sub.status === 'Payment Failed' ? 'bg-red-500 bg-opacity-20 text-red-400 border border-red-500 hover:bg-opacity-30' : 'bg-[#29A8FF] bg-opacity-10 text-[#29A8FF] border border-[#29A8FF] hover:bg-opacity-20'} transition-colors`}>
                {sub.action}
              </button>}
          </div>)}
      </div>
    </section>;
};