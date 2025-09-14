// import React from 'react';
import { HeroSection } from './HeroSection';
import { ActiveSubscriptions } from './ActiveSubscriptions';
import { BillingCalendar } from './BillingCalendar';
import { BillingAdmin } from './BillingAdmin';
import { InvoicesDashboard } from './InvoicesDashboard';
import { EdgeCaseHandling } from './EdgeCaseHandling';
import { AnalyticsSection } from './AnalyticsSection';
import { Footer } from './Footer';
interface DashboardProps {
  activeSection: string;
}
export const Dashboard = ({
  activeSection
}: DashboardProps) => {
  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard':
        return <>
            <HeroSection />
            <ActiveSubscriptions />
            <BillingCalendar />
          </>;
      case 'subscriptions':
        return <ActiveSubscriptions />;
      case 'calendar':
        return <BillingCalendar />;
      case 'billing':
        return <BillingAdmin />;
      case 'invoices':
        return <InvoicesDashboard />;
      case 'protection':
        return <EdgeCaseHandling />;
      case 'analytics':
        return <AnalyticsSection />;
      default:
        return <HeroSection />;
    }
  };
  return <div className="ml-64 w-full min-h-screen">
      <main className="p-6 pb-20">{renderSection()}</main>
      <Footer />
    </div>;
};