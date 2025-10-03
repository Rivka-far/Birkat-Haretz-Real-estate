import axios from 'axios';
import type { 
  Project, 
  Apartment, 
  ContactForm, 
  SearchFilters, 
  Inquiry, 
  Customer, 
  PaymentReport,
  AdminStats 
} from '../types';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Projects API
export const projectsApi = {
  getAll: () => api.get<Project[]>('/projects'),
  getById: (id: string) => api.get<{project: Project, apartments: Apartment[]}>(`/projects/${id}`),
};

// Apartments API  
export const apartmentsApi = {
  search: (filters: SearchFilters) => api.get<Apartment[]>('/apartments', { params: filters }),
  getById: (id: string) => api.get<Apartment>(`/apartments/${id}`),
};

// Contact API
export const contactApi = {
  sendMessage: (data: ContactForm) => api.post('/contact', data),
  subscribe: (email: string, projectId?: string) => 
    api.post('/contact/subscribe', { email, projectId }),
  share: (data: {
    projectId?: string;
    apartmentId?: string;
    senderEmail: string;
    recipientEmail: string;
    message?: string;
  }) => api.post('/contact/share', data),
  createInquiry: (data: Partial<Inquiry>) => api.post('/contact/inquiry', data),
  getInquiries: (email: string) => api.get<Inquiry[]>(`/contact/inquiries?email=${email}`),
  getInquiry: (id: string) => api.get<Inquiry>(`/contact/inquiries/${id}`),
};

// Auth API
export const authApi = {
  customerLogin: (email: string, phone: string) => 
    api.post('/auth/customer/login', { email, phone }),
  adminLogin: (username: string, password: string) => 
    api.post('/auth/admin/login', { username, password }),
};

// Customer API
export const customerApi = {
  getProfile: (email: string) => api.get<Customer>(`/customer/profile/${email}`),
  getInquiries: (email: string) => api.get<Inquiry[]>(`/customer/inquiries/${email}`),
  getPaymentReports: (email: string) => api.get<PaymentReport[]>(`/customer/payment-reports/${email}`),
  getPaymentReport: (email: string, apartmentId: string) => 
    api.get<PaymentReport>(`/customer/payment-reports/${email}/${apartmentId}`),
  getProjects: (email: string) => api.get<Project[]>(`/customer/projects/${email}`),
  updateProfile: (email: string, data: Partial<Customer>) => 
    api.put(`/customer/profile/${email}`, data),
};

// Admin API
export const adminApi = {
  // Stats
  getStats: () => api.get<AdminStats>('/admin/stats'),
  
  // Projects Management
  getProjects: () => api.get<Project[]>('/admin/projects'),
  createProject: (data: Partial<Project>) => api.post('/admin/projects', data),
  updateProject: (id: string, data: Partial<Project>) => api.put(`/admin/projects/${id}`, data),
  updateConstructionPhotos: (id: string, photos: string[]) => 
    api.put(`/admin/projects/${id}/construction-photos`, { constructionPhotos: photos }),
  deleteProject: (id: string) => api.delete(`/admin/projects/${id}`),
  
  // Apartments Management
  getApartments: () => api.get<Apartment[]>('/admin/apartments'),
  createApartment: (data: Partial<Apartment>) => api.post('/admin/apartments', data),
  updateApartment: (id: string, data: Partial<Apartment>) => api.put(`/admin/apartments/${id}`, data),
  deleteApartment: (id: string) => api.delete(`/admin/apartments/${id}`),
  
  // Inquiries Management
  getInquiries: () => api.get<Inquiry[]>('/admin/inquiries'),
  updateInquiry: (id: string, data: { status: string; adminResponse?: string }) => 
    api.put(`/admin/inquiries/${id}`, data),
  
  // Contacts Management
  getContacts: () => api.get<ContactForm[]>('/admin/contacts'),
  
  // Subscriptions Management
  getSubscriptions: () => api.get('/admin/subscriptions'),
  
  // Payment Reports Management
  getPaymentReports: () => api.get<PaymentReport[]>('/admin/payment-reports'),
  createPaymentReport: (data: Partial<PaymentReport>) => api.post('/admin/payment-reports', data),
  updatePaymentReport: (id: string, data: Partial<PaymentReport>) => 
    api.put(`/admin/payment-reports/${id}`, data),
};

export default api;