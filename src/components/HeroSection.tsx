// import React from 'react';
import { ShieldIcon, CreditCardIcon } from 'lucide-react';
export const HeroSection = () => {
  return <section className="bg-[#12121E] rounded-lg shadow-xl p-8 mb-6 border border-gray-800">
      <div className="max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Smart Billing. <span className="gradient-text">Simple Control.</span>
        </h1>
        <p className="text-lg text-gray-300 mb-8">
          Easily manage all your cybersecurity subscriptions in one place –
          secure, transparent, and effortless.
        </p>
        <div className="flex flex-wrap gap-4">
          <button className="flex items-center px-6 py-3 gradient-bg text-white font-medium rounded-md hover:opacity-90 transition-opacity">
            <ShieldIcon size={18} className="mr-2" />
            View Subscriptions
          </button>
          <button className="flex items-center px-6 py-3 bg-transparent text-white font-medium rounded-md border border-gray-600 hover:border-gray-400 transition-colors">
            <CreditCardIcon size={18} className="mr-2" />
            Manage Billing
          </button>
        </div>
      </div>
    </section>;
};