
import { Visit, CheckIn } from './types';

const VISITS_KEY = 'orchard_pulse_visits';
const CHECKINS_KEY = 'orchard_pulse_checkins';

export const getVisits = (): Visit[] => {
  const data = localStorage.getItem(VISITS_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveVisit = (visit: Visit) => {
  const visits = getVisits();
  visits.push(visit);
  localStorage.setItem(VISITS_KEY, JSON.stringify(visits));
};

export const getCheckIns = (): CheckIn[] => {
  const data = localStorage.getItem(CHECKINS_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveCheckIn = (checkIn: CheckIn) => {
  const checkIns = getCheckIns();
  checkIns.push(checkIn);
  localStorage.setItem(CHECKINS_KEY, JSON.stringify(checkIns));
};

export const clearAllData = () => {
  localStorage.removeItem(VISITS_KEY);
  localStorage.removeItem(CHECKINS_KEY);
  window.location.reload();
};
