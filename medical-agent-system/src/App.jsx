import { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import './index.css';

// Placeholder components - will be moved to separate files later
import Sidebar from './layout/Sidebar';
import Header from './layout/Header';
import DashboardHome from './features/dashboard/DashboardHome';
import SymptomChecker from './features/symptom-checker/SymptomChecker';
import ReportAnalyzer from './features/report-analyzer/ReportAnalyzer';
import Settings from './features/settings/Settings';
import UserProfile from './features/profile/UserProfile';
import VitalsTracker from './features/vitals/VitalsTracker';
import MedicationManager from './features/medications/MedicationManager';
import HealthHub from './features/awareness/HealthHub';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardHome setActiveTab={setActiveTab} />;
      case 'symptoms':
        return <SymptomChecker />;
      case 'reports':
        return <ReportAnalyzer />;
      case 'vitals':
        return <VitalsTracker />;
      case 'medications':
        return <MedicationManager />;
      case 'awareness':
        return <HealthHub />;
      case 'settings':
        return <Settings />;
      case 'profile':
        return <UserProfile />;
      default:
        return <DashboardHome setActiveTab={setActiveTab} />;
    }
  };

  return (
    <ThemeProvider>
      <div className="app-container" style={{ display: 'flex', width: '100vw', height: '100vh', background: 'var(--bg-app)', color: 'var(--text-main)', transition: 'background-color 0.3s ease, color 0.3s ease' }}>
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <Header title="Medical Agent" setActiveTab={setActiveTab} />
          <div style={{ flex: 1, overflowY: 'auto', padding: '2rem' }}>
            {renderContent()}
          </div>
        </main>
      </div>
    </ThemeProvider>
  );
}

export default App;
