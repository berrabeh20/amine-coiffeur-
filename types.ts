
export enum AppScreen {
  SPLASH = 'SPLASH',
  ROLE_SELECTION = 'ROLE_SELECTION',
  USER_AUTH = 'USER_AUTH',
  BARBER_AUTH = 'BARBER_AUTH',
  USER_HOME = 'USER_HOME',
  BARBER_HOME = 'BARBER_HOME',
  BARBER_PROFILE = 'BARBER_PROFILE',
  WORKSHOP_DETAILS = 'WORKSHOP_DETAILS',
  BOOKING = 'BOOKING',
  RATING = 'RATING',
  CREATE_WORKSHOP = 'CREATE_WORKSHOP'
}

export enum UserRole {
  CUSTOMER = 'CUSTOMER',
  BARBER = 'BARBER'
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  avatar?: string;
  // Specific for Barber
  experience?: string;
  city?: string;
  rating?: number;
  ratingCount?: number; // تتبع عدد التقييمات
  workshopId?: string;
  isAvailable?: boolean;
  workingHoursStart?: string; // e.g. "09:00"
  workingHoursEnd?: string;   // e.g. "20:00"
}

export interface Workshop {
  id: string;
  name: string;
  ownerId: string;
  ownerName: string;
  rating: number;
  thumbnail: string;
  description: string;
}

export interface JoinRequest {
  id: string;
  barberId: string;
  barberName: string;
  barberAvatar?: string;
  barberExperience?: string;
  workshopId: string;
  workshopName: string;
  status: 'pending' | 'accepted' | 'rejected';
}

export interface Appointment {
  id: string;
  customerId: string;
  customerName: string;
  barberId: string;
  barberName: string;
  time: string;
  service: string;
  status: 'pending' | 'accepted' | 'rejected' | 'completed';
  isRated?: boolean; // هل تم تقييم هذا الموعد؟
}

export interface Service {
  id: string;
  name: string;
  duration: number; // in minutes
  price: string;
}
