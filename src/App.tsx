import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
export function App() {
  const [activeSection, setActiveSection] = useState('dashboard');
  return <div className="flex w-full min-h-screen bg-[#0A0A12] font-sans">
      <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
      <Dashboard activeSection={activeSection} />
    </div>;
}