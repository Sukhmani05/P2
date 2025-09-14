// import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { PieChart, Pie, Cell, Legend } from 'recharts';
import { TrendingUpIcon, FilterIcon } from 'lucide-react';
export const AnalyticsSection = () => {
  // Sample data for charts
  const monthlyData = [{
    name: 'Apr',
    amount: 1200
  }, {
    name: 'May',
    amount: 1500
  }, {
    name: 'Jun',
    amount: 1300
  }, {
    name: 'Jul',
    amount: 1450
  }, {
    name: 'Aug',
    amount: 1600
  }, {
    name: 'Sep',
    amount: 1750
  }];
  const moduleData = [{
    name: 'Cloud Security',
    value: 350
  }, {
    name: 'Endpoint Security',
    value: 450
  }, {
    name: 'Network Security',
    value: 520
  }, {
    name: 'Compliance Support',
    value: 275
  }, {
    name: 'VAPT Services',
    value: 150
  }];
  const COLORS = ['#29A8FF', '#6C63FF', '#3CDFFF', '#FF61D2', '#5D5FEF'];
  return <section className="space-y-6">
      <div className="bg-[#12121E] rounded-lg shadow-xl p-8 border border-gray-800">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">
              Insights & Trends
            </h2>
            <p className="text-gray-300">
              Understand your spending patterns and optimize your security
              investment.
            </p>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 text-sm font-medium text-gray-300 border border-gray-700 rounded-md hover:border-gray-500 transition-colors">
              <FilterIcon size={16} className="inline mr-1" />
              Filter
            </button>
            <button className="px-4 py-2 text-sm font-medium text-[#29A8FF] border border-[#29A8FF] rounded-md hover:bg-[#29A8FF] hover:bg-opacity-10 transition-colors">
              Last 6 Months
            </button>
          </div>
        </div>
        <div className="mb-8">
          <h3 className="font-semibold text-lg text-white mb-4">
            Billing Trends
          </h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333" />
                <XAxis dataKey="name" stroke="#999" />
                <YAxis stroke="#999" />
                <Tooltip formatter={value => [`$${value}`, 'Amount']} labelStyle={{
                color: '#333'
              }} contentStyle={{
                backgroundColor: '#1A1A2E',
                border: '1px solid #333',
                color: '#fff'
              }} />
                <defs>
                  <linearGradient id="barGradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#29A8FF" />
                    <stop offset="100%" stopColor="#6C63FF" />
                  </linearGradient>
                </defs>
                <Bar dataKey="amount" fill="url(#barGradient)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold text-lg text-white mb-4">
              Module Distribution
            </h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={moduleData} cx="50%" cy="50%" labelLine={false} outerRadius={80} fill="#8884d8" dataKey="value" label={({
                  name,
                  percent
                }) => `${name}: ${(percent * 100).toFixed(0)}%`}>
                    {moduleData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                  </Pie>
                  <Legend />
                  <Tooltip formatter={value => [`$${value}`, 'Amount']} contentStyle={{
                  backgroundColor: '#1A1A2E',
                  border: '1px solid #333',
                  color: '#fff'
                }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-white mb-4">
              Usage Statistics
            </h3>
            <div className="bg-[#1A1A2E] border border-gray-800 rounded-lg p-4 h-80 flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-white">
                  Cloud Security Usage
                </span>
                <span className="text-sm font-medium text-white">85%</span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-2.5 mb-4">
                <div className="gradient-bg h-2.5 rounded-full" style={{
                width: '85%'
              }}></div>
              </div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-white">
                  Endpoint Security Usage
                </span>
                <span className="text-sm font-medium text-white">62%</span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-2.5 mb-4">
                <div className="bg-[#6C63FF] h-2.5 rounded-full" style={{
                width: '62%'
              }}></div>
              </div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-white">
                  Network Security Usage
                </span>
                <span className="text-sm font-medium text-white">94%</span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-2.5 mb-4">
                <div className="bg-[#3CDFFF] h-2.5 rounded-full" style={{
                width: '94%'
              }}></div>
              </div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-white">
                  Compliance Support Usage
                </span>
                <span className="text-sm font-medium text-white">45%</span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-2.5 mb-4">
                <div className="bg-[#FF61D2] h-2.5 rounded-full" style={{
                width: '45%'
              }}></div>
              </div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-white">
                  VAPT Services Usage
                </span>
                <span className="text-sm font-medium text-white">30%</span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-2.5">
                <div className="bg-[#5D5FEF] h-2.5 rounded-full" style={{
                width: '30%'
              }}></div>
              </div>
              <div className="mt-auto pt-4 border-t border-gray-700">
                <div className="flex items-center text-sm text-gray-400">
                  <TrendingUpIcon size={16} className="mr-1 text-green-400" />
                  Usage trending up 12% compared to last month
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};