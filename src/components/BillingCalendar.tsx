// import React from 'react';
import { CalendarIcon } from 'lucide-react';
export const BillingCalendar = () => {
  const currentMonth = new Date().toLocaleString('default', {
    month: 'long',
    year: 'numeric'
  });
  // Sample billing events
  const billingEvents = [{
    date: '15 Sep',
    module: 'Cloud Security',
    amount: '$350'
  }, {
    date: '28 Sep',
    module: 'Compliance Support',
    amount: '$275'
  }, {
    date: '03 Oct',
    module: 'Endpoint Security',
    amount: '$450'
  }, {
    date: '12 Oct',
    module: 'Network Security',
    amount: '$520'
  }];
  return <section className="bg-[#12121E] rounded-lg shadow-xl p-8 mb-6 border border-gray-800">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">
            Your Renewal Schedule
          </h2>
          <p className="text-gray-300">
            Get a quick glance at your upcoming billing dates and plan
            accordingly.
          </p>
        </div>
        <div className="bg-[#1A1A2E] p-3 rounded-full">
          <CalendarIcon size={24} className="text-[#29A8FF]" />
        </div>
      </div>
      <div className="border border-gray-800 rounded-lg overflow-hidden">
        <div className="bg-[#1A1A2E] p-4 border-b border-gray-800">
          <h3 className="font-medium text-white">{currentMonth}</h3>
        </div>
        <div className="divide-y divide-gray-800">
          {billingEvents.map((event, index) => <div key={index} className="p-4 flex items-center justify-between hover:bg-[#1A1A2E] transition-colors">
              <div className="flex items-center">
                <div className="w-10 h-10 gradient-bg rounded-full flex items-center justify-center mr-4">
                  <span className="font-medium text-white">
                    {event.date.split(' ')[0]}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-white">{event.module}</p>
                  <p className="text-sm text-gray-400">{event.date}</p>
                </div>
              </div>
              <span className="font-medium text-white">{event.amount}</span>
            </div>)}
        </div>
      </div>
      <div className="mt-4 text-center">
        <button className="text-[#29A8FF] font-medium hover:text-[#6C63FF] transition-colors">
          View Full Calendar
        </button>
      </div>
    </section>;
};