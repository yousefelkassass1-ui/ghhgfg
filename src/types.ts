export type RoomType = 'meeting_room' | 'private_office' | 'shared_desk' | 'podcast_studio' | 'event_space';
export type RoomStatus = 'available' | 'busy' | 'maintenance';

export interface Room {
  id: string;
  name: string;
  type: RoomType;
  image: string;
  capacity: number;
  hourlyPrice: number;
  dailyPrice: number;
  features: string[];
  description: string;
  status: RoomStatus;
  updatedAt: string;
}

export type ServiceCategory = 'hospitality' | 'tech' | 'admin' | 'events' | 'perks';
export type ServiceBilling = 'free' | 'hourly' | 'daily' | 'monthly' | 'per_use';

export interface Service {
  id: string;
  name: string;
  category: ServiceCategory;
  icon: string;
  price: number;
  billingType: ServiceBilling;
  description: string;
  includedInPackages: boolean;
  status: 'active' | 'inactive';
  updatedAt: string;
}

export interface VirtualOfficePackage {
  id: string;
  name: string;
  monthlyPrice: number;
  yearlyPrice: number;
  badge?: string;
  features: string[];
  status: 'active' | 'archived';
  isPopular?: boolean;
  updatedAt: string;
}

export type CourseCategory = 'tech' | 'business' | 'marketing' | 'design' | 'soft_skills';

export interface Course {
  id: string;
  title: string;
  instructor: string;
  category: CourseCategory;
  price: number;
  duration: string;
  startDate: string;
  maxSeats: number;
  features: string[];
  description: string;
  image?: string;
  status: 'upcoming' | 'active' | 'completed';
  updatedAt: string;
}

export type VirtualServiceCategory = 'legal' | 'accounting' | 'digital_address' | 'it_support' | 'design_marketing' | 'call_center';

export interface VirtualService {
  id: string;
  name: string;
  category: VirtualServiceCategory;
  price: number;
  billingType: 'monthly' | 'yearly' | 'per_project' | 'per_use';
  features: string[];
  description: string;
  status: 'active' | 'inactive';
  updatedAt: string;
}

export interface GoogleSheetConfig {
  spreadsheetId: string;
  webhookUrl: string;
  lastSynced: string | null;
  autoSync: boolean;
  status: 'connected' | 'disconnected' | 'syncing' | 'error';
  apiKey?: string;
}

export interface SyncLog {
  id: string;
  timestamp: string;
  action: 'push' | 'pull' | 'auto_sync' | 'format';
  status: 'success' | 'error' | 'info';
  message: string;
  itemsCount: number;
}

export interface SpintoData {
  rooms: Room[];
  courses: Course[];
  services: Service[];
  virtualOffices: VirtualOfficePackage[];
  virtualServices: VirtualService[];
  config: GoogleSheetConfig;
  logs: SyncLog[];
}
