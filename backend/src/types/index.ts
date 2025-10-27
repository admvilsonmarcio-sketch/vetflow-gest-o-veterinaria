import { Request } from 'express';
import { User } from '@prisma/client';

// Extensão do Request do Express para incluir usuário autenticado
export interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    roleId: string;
    roleName: string;
  };
}

// Tipos de resposta padrão
export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
  errors?: any[];
}

// Tipos de paginação
export interface PaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Tipos de filtros
export interface DateRange {
  startDate: Date;
  endDate: Date;
}

// Tipos de dashboard
export interface DashboardMetrics {
  totalAppointments: number;
  totalRevenue: number;
  totalPets: number;
  totalTutors: number;
  appointmentsByStatus: Record<string, number>;
  revenueByMonth: Array<{ month: string; revenue: number }>;
  topServices: Array<{ name: string; count: number }>;
}

// Tipos de N8n
export interface N8nWebhookPayload {
  event: string;
  data: any;
  timestamp: Date;
}

export interface N8nResponse {
  success: boolean;
  message?: string;
  data?: any;
}

