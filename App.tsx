
import React, { useState, useEffect, useCallback } from 'react';
import { View, Visit, Role, CheckIn, OrchardStats, TierLevel } from './types';
import { saveVisit, getVisits, getCheckIns, saveCheckIn, clearAllData } from './storage';
import CheckInView from './components/CheckInView';
import AdminDashboard from './components/AdminDashboard';
import StrategyView from './components/StrategyView';
import { Layout } from './components/Layout';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('checkin');
  const [lastVisitId, setLastVisitId] = useState<string | null>(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  useEffect(() => {
    const visitId = `v-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const newVisit: Visit = { id: visitId, timestamp: Date.now() };
    saveVisit(newVisit);
    setLastVisitId(visitId);
    setRefreshTrigger(prev => prev + 1);
  }, []);

  const handleCheckInSubmit = useCallback((data: { name: string; email: string; role: Role }) => {
    if (!lastVisitId) return;
    const points = data.role === Role.Volunteer ? 5 : 1;
    const newCheckIn: CheckIn = {
      id: `ci-${Date.now()}`,
      visitId: lastVisitId,
      name: data.name,
      email: data.email,
      role: data.role,
      points: points,
      timestamp: Date.now(),
    };
    saveCheckIn(newCheckIn);
    setRefreshTrigger(prev => prev + 1);
  }, [lastVisitId]);

  const calculateStats = (): OrchardStats => {
    const visits = getVisits();
    const checkins = getCheckIns();
    const volunteerCount = checkins.filter(c => c.role === Role.Volunteer).length;
    const donorCount = checkins.filter(c => c.role === Role.Donor).length;
    const totalPoints = checkins.reduce((sum, c) => sum + c.points, 0);
    
    let currentTier = TierLevel.Seed;
    let pointsToNextTier = 100 - totalPoints;

    if (totalPoints >= 300) {
      currentTier = TierLevel.Forest;
      pointsToNextTier = 0;
    } else if (totalPoints >= 100) {
      currentTier = TierLevel.Tree;
      pointsToNextTier = 300 - totalPoints;
    }

    return {
      totalVisits: visits.length,
      totalCheckIns: checkins.length,
      volunteerCount,
      donorCount,
      conversionRate: visits.length > 0 ? (checkins.length / visits.length) * 100 : 0,
      totalPoints,
      currentTier,
      pointsToNextTier
    };
  };

  const stats = calculateStats();

  return (
    <Layout currentView={currentView} setView={setCurrentView}>
      <main className="max-w-6xl mx-auto px-4 py-8">
        {currentView === 'checkin' && <CheckInView onSubmit={handleCheckInSubmit} stats={stats} />}
        {currentView === 'admin' && <AdminDashboard stats={stats} onReset={clearAllData} />}
        {currentView === 'strategy' && <StrategyView stats={stats} />}
      </main>
    </Layout>
  );
};

export default App;
