// src/types/index.ts
export interface Project {
  _id: string;
  name: string;
  description?: string;
  location: string;
  status: 'תכנון' | 'בנייה' | 'הושלם';
  constructionStart?: Date;
  constructionEnd?: Date;
  images: string[];
  constructionPhotos: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Apartment {
  _id: string;
  projectId: string | Project;
  apartmentNumber: string;
  rooms: number;
  area: number;
  floor: number;
  price: number;
  direction?: string;
  architecturalPlan?: string;
  status: 'זמינה' | 'נמכרה' | 'שמורה';
  balconyArea?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ContactForm {
  name: string;
  phone: string;
  email: string;
  message?: string;
  apartmentId?: string;
  projectId?: string;
}

export interface SearchFilters {
  rooms?: number;
  minPrice?: number;
  maxPrice?: number;
  projectId?: string;
  floor?: number;
  direction?: string;
  minArea?: number;
  maxArea?: number;
}

export interface Inquiry {
  _id: string;
  customerName: string;
  email: string;
  phone: string;
  apartmentId?: string | Apartment;
  projectId?: string | Project;
  category: 'בדיקת סטטוס' | 'סיור בפרויקט' | 'כללי';
  description?: string;
  status: 'פתוח' | 'בטיפול' | 'סגור';
  adminResponse?: string;
  respondedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Customer {
  _id: string;
  email: string;
  phone: string;
  name?: string;
  apartments: string[] | Apartment[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface PaymentReport {
  _id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  apartmentId: string | Apartment;
  totalAmount: number;
  paidAmount: number;
  remainingAmount: number;
  paymentSchedule: PaymentScheduleItem[];
  nextPaymentDate?: Date;
  nextPaymentAmount?: number;
  contractDate?: Date;
  contractNumber?: string;
  status: 'פעיל' | 'הושלם' | 'באיחור' | 'מופסק';
  createdAt: Date;
  updatedAt: Date;
}

export interface PaymentScheduleItem {
  dueDate: Date;
  amount: number;
  description?: string;
  isPaid: boolean;
  paidDate?: Date;
  paymentMethod?: string;
}

export interface AdminStats {
  projects: number;
  apartments: {
    total: number;
    available: number;
    sold: number;
    reserved: number;
  };
  inquiries: {
    total: number;
    open: number;
  };
  subscriptions: number;
}