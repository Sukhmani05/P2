// import React from 'react';
import { FileTextIcon, DownloadIcon, CreditCardIcon, DollarSignIcon, HistoryIcon } from 'lucide-react';
export const InvoicesDashboard = () => {
  const invoices = [{
    number: '#2457',
    due: '15 Sep 2025',
    amount: '$450',
    status: 'Unpaid',
    action: 'Pay Now',
    actionColor: 'blue'
  }, {
    number: '#2456',
    due: '28 Aug 2025',
    amount: '$275',
    status: 'Paid',
    action: 'Download',
    actionColor: 'gray'
  }, {
    number: '#2455',
    due: '15 Aug 2025',
    amount: '$350',
    status: 'Paid',
    action: 'Download',
    actionColor: 'gray'
  }, {
    number: '#2454',
    due: '28 Jul 2025',
    amount: '$450',
    status: 'Paid',
    action: 'Download',
    actionColor: 'gray'
  }];
  const featureCards = [{
    title: 'Payment History',
    description: 'View your complete transaction history, download receipts, and track payment confirmations with ease.',
    icon: <HistoryIcon size={24} className="text-[#29A8FF]" />
  }, {
    title: 'Multi-Currency Support',
    description: 'Whether you pay in USD, EUR, or INR – our platform adapts to your needs.',
    icon: <DollarSignIcon size={24} className="text-[#29A8FF]" />
  }];
  return <section className="space-y-6">
      <div className="bg-[#12121E] rounded-lg shadow-xl p-8 border border-gray-800">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">
              Your Invoices
            </h2>
            <p className="text-gray-300">
              All your invoices in one place – clear, detailed, and
              downloadable.
            </p>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 text-sm font-medium text-gray-300 border border-gray-700 rounded-md hover:border-gray-500 transition-colors">
              Filter
            </button>
            <button className="px-4 py-2 text-sm font-medium text-white gradient-bg rounded-md hover:opacity-90 transition-opacity">
              <DownloadIcon size={16} className="inline mr-1" />
              Export All
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-[#1A1A2E] text-left">
              <tr>
                <th className="py-3 px-4 text-sm font-medium text-gray-400">
                  Invoice
                </th>
                <th className="py-3 px-4 text-sm font-medium text-gray-400">
                  Due Date
                </th>
                <th className="py-3 px-4 text-sm font-medium text-gray-400">
                  Amount
                </th>
                <th className="py-3 px-4 text-sm font-medium text-gray-400">
                  Status
                </th>
                <th className="py-3 px-4 text-sm font-medium text-gray-400">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {invoices.map((invoice, index) => <tr key={index} className="hover:bg-[#1A1A2E] transition-colors">
                  <td className="py-4 px-4">
                    <div className="flex items-center">
                      <FileTextIcon size={16} className="text-gray-500 mr-2" />
                      <span className="text-gray-300">{invoice.number}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-gray-300">{invoice.due}</td>
                  <td className="py-4 px-4 font-medium text-white">
                    {invoice.amount}
                  </td>
                  <td className="py-4 px-4">
                    <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${invoice.status === 'Paid' ? 'bg-green-900 bg-opacity-30 text-green-400' : 'bg-yellow-900 bg-opacity-30 text-yellow-400'}`}>
                      {invoice.status}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <button className={`px-3 py-1 text-xs font-medium rounded ${invoice.actionColor === 'blue' ? 'gradient-bg text-white hover:opacity-90' : 'text-gray-300 border border-gray-700 hover:border-gray-500'} transition-colors`}>
                      {invoice.status === 'Paid' ? <DownloadIcon size={14} className="inline mr-1" /> : <CreditCardIcon size={14} className="inline mr-1" />}
                      {invoice.action}
                    </button>
                  </td>
                </tr>)}
            </tbody>
          </table>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {featureCards.map((card, index) => <div key={index} className="bg-[#12121E] rounded-lg shadow-xl p-6 border border-gray-800">
            <div className="flex items-center mb-4">
              <div className="bg-[#1A1A2E] p-3 rounded-full mr-4">
                {card.icon}
              </div>
              <h3 className="font-semibold text-lg text-white">{card.title}</h3>
            </div>
            <p className="text-gray-300">{card.description}</p>
          </div>)}
      </div>
    </section>;
};