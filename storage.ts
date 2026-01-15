
import { UserAccount, Workshop, Appointment, JoinRequest } from './types';

const KEYS = {
  USERS: 'amine_users',
  WORKSHOPS: 'amine_workshops',
  APPOINTMENTS: 'amine_appointments',
  JOIN_REQUESTS: 'amine_join_requests'
};

export const db = {
  getUsers: (): UserAccount[] => JSON.parse(localStorage.getItem(KEYS.USERS) || '[]'),
  saveUser: (user: UserAccount) => {
    const users = db.getUsers();
    const index = users.findIndex(u => u.id === user.id || u.email === user.email);
    if (index > -1) users[index] = { ...users[index], ...user };
    else users.push(user);
    localStorage.setItem(KEYS.USERS, JSON.stringify(users));
  },
  
  getWorkshops: (): Workshop[] => JSON.parse(localStorage.getItem(KEYS.WORKSHOPS) || '[]'),
  saveWorkshop: (ws: Workshop) => {
    const wss = db.getWorkshops();
    wss.push(ws);
    localStorage.setItem(KEYS.WORKSHOPS, JSON.stringify(wss));
  },

  getJoinRequests: (): JoinRequest[] => JSON.parse(localStorage.getItem(KEYS.JOIN_REQUESTS) || '[]'),
  saveJoinRequest: (req: JoinRequest) => {
    const reqs = db.getJoinRequests();
    reqs.push(req);
    localStorage.setItem(KEYS.JOIN_REQUESTS, JSON.stringify(reqs));
  },
  updateJoinRequestStatus: (id: string, status: JoinRequest['status']) => {
    const reqs = db.getJoinRequests();
    const index = reqs.findIndex(r => r.id === id);
    if (index > -1) {
      reqs[index].status = status;
      localStorage.setItem(KEYS.JOIN_REQUESTS, JSON.stringify(reqs));
      
      if (status === 'accepted') {
        const barberId = reqs[index].barberId;
        const workshopId = reqs[index].workshopId;
        const users = db.getUsers();
        const bIdx = users.findIndex(u => u.id === barberId);
        if (bIdx > -1) {
          users[bIdx].workshopId = workshopId;
          localStorage.setItem(KEYS.USERS, JSON.stringify(users));
        }
      }
    }
  },

  getAppointments: (): Appointment[] => JSON.parse(localStorage.getItem(KEYS.APPOINTMENTS) || '[]'),
  saveAppointment: (app: Appointment) => {
    const apps = db.getAppointments();
    apps.push(app);
    localStorage.setItem(KEYS.APPOINTMENTS, JSON.stringify(apps));
  },
  updateAppointment: (id: string, status: Appointment['status']) => {
    const apps = db.getAppointments();
    const index = apps.findIndex(a => a.id === id);
    if (index > -1) {
      apps[index].status = status;
      localStorage.setItem(KEYS.APPOINTMENTS, JSON.stringify(apps));
    }
  },

  rateBarber: (appointmentId: string, barberId: string, rating: number) => {
    // 1. تحديث الموعد كمقيم
    const apps = db.getAppointments();
    const appIdx = apps.findIndex(a => a.id === appointmentId);
    if (appIdx > -1) {
      apps[appIdx].isRated = true;
      localStorage.setItem(KEYS.APPOINTMENTS, JSON.stringify(apps));
    }

    // 2. تحديث تقييم الحلاق
    const users = db.getUsers();
    const uIdx = users.findIndex(u => u.id === barberId);
    if (uIdx > -1) {
      const barber = users[uIdx];
      const currentRating = barber.rating || 5;
      const currentCount = barber.ratingCount || 1;
      
      const newCount = currentCount + 1;
      const newRating = ((currentRating * currentCount) + rating) / newCount;
      
      barber.rating = parseFloat(newRating.toFixed(1));
      barber.ratingCount = newCount;
      
      localStorage.setItem(KEYS.USERS, JSON.stringify(users));
    }
  }
};
