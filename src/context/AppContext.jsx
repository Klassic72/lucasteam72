import React, { createContext, useContext, useState, useCallback } from 'react';
import { MOCK_USER, MOCK_CATCHES, MOCK_PARTY, MOCK_LAKES } from '../data/mockData';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser]             = useState(MOCK_USER);
  const [catches, setCatches]       = useState(MOCK_CATCHES);
  const [party, setParty]           = useState(MOCK_PARTY);
  const [selectedLake, setSelectedLake] = useState(MOCK_LAKES[0]);
  const [notifications, setNotifications] = useState([
    { id: 'n1', type: 'party_catch', username: 'Jake_Fisher', species: 'Largemouth Bass',
      weight: 6.2, lake: 'Lake Erie', character: { sprite: '🏕️', pet: '🐶', dance: '🕺 Victory Spin',
      hat: '🎩 Captain Hat', rod: '🎣 Neon Rod' }, unread: true },
  ]);
  const [inventory, setInventory]   = useState([]);
  const [activeNotifPopup, setActiveNotifPopup] = useState(null);

  const addPoints = useCallback((amount) => {
    setUser(u => ({ ...u, points: u.points + amount }));
  }, []);

  const deductPoints = useCallback((amount) => {
    setUser(u => ({ ...u, points: Math.max(0, u.points - amount) }));
    return true;
  }, []);

  const equipItem = useCallback((category, item) => {
    setUser(u => ({
      ...u,
      character: { ...u.character, [category]: { icon: item.icon, name: item.name } },
    }));
  }, []);

  const buyItem = useCallback((item, category) => {
    if (user.points < item.pts) return false;
    deductPoints(item.pts);
    setInventory(inv => [...inv, { ...item, category, equipped: false }]);
    equipItem(category, item);
    return true;
  }, [user.points, deductPoints, equipItem]);

  const logCatch = useCallback((catchData) => {
    const pts = catchData.pointsEarned || 100;
    const newCatch = {
      id: 'c' + Date.now(),
      userId: user.id,
      username: user.username,
      initials: user.username.slice(0, 2).toUpperCase(),
      avatarColor: '#00d4ff',
      partyMember: false,
      ...catchData,
      verified: catchData.aiConfidence >= 80,
      timeAgo: 'Just now',
      reactions: { fire: 0, trophy: 0, comments: 0 },
    };
    setCatches(c => [newCatch, ...c]);
    addPoints(pts);
    // Trigger party notification simulation
    setActiveNotifPopup({
      username: user.username,
      species: catchData.species,
      weight: catchData.weight,
      lake: catchData.lake,
      character: user.character,
    });
    return newCatch;
  }, [user, addPoints]);

  const dismissNotifPopup = useCallback(() => setActiveNotifPopup(null), []);

  const markNotificationsRead = useCallback(() => {
    setNotifications(n => n.map(x => ({ ...x, unread: false })));
  }, []);

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <AppContext.Provider value={{
      user, setUser,
      catches, setCatches,
      party, setParty,
      selectedLake, setSelectedLake,
      notifications, unreadCount,
      inventory,
      activeNotifPopup, dismissNotifPopup,
      addPoints, deductPoints, buyItem, equipItem, logCatch,
      markNotificationsRead,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
