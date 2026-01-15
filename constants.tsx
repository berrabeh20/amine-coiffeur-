
import { Service } from './types';

export const COLORS = {
  GOLD: '#FFD700',
  BLACK: '#000000',
  WHITE: '#FFFFFF',
  GRAY: '#1a1a1a'
};

export const MOCK_SERVICES: Service[] = [
  { id: '1', name: 'حلاقة شعر', duration: 30, price: '50 MRU' },
  { id: '2', name: 'حلاقة ذقن', duration: 15, price: '30 MRU' },
  { id: '3', name: 'غسيل وتصفيف', duration: 20, price: '40 MRU' },
  { id: '4', name: 'حلاقة كاملة', duration: 45, price: '80 MRU' },
];

export const DEFAULT_AVATAR = "https://www.w3schools.com/howto/img_avatar.png";
export const DEFAULT_WORKSHOP_IMG = "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80&w=600";
