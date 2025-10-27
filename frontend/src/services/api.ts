import axios, { AxiosInstance, AxiosError } from 'axios';
import toast from 'react-hot-toast';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: API_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Interceptor para adicionar token
    this.api.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('accessToken');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Interceptor para tratar erros
    this.api.interceptors.response.use(
      (response) => response,
      (error: AxiosError<any>) => {
        if (error.response) {
          const message = error.response.data?.error || 'Erro ao processar requisição';
          
          if (error.response.status === 401) {
            localStorage.removeItem('accessToken');
            localStorage.removeItem('user');
            window.location.href = '/login';
            toast.error('Sessão expirada. Faça login novamente.');
          } else {
            toast.error(message);
          }
        } else {
          toast.error('Erro de conexão com o servidor');
        }
        return Promise.reject(error);
      }
    );
  }

  // Auth
  async login(email: string, password: string) {
    const response = await this.api.post('/auth/login', { email, password });
    return response.data;
  }

  async register(data: any) {
    const response = await this.api.post('/auth/register', data);
    return response.data;
  }

  async getProfile() {
    const response = await this.api.get('/auth/profile');
    return response.data;
  }

  // Tutors
  async getTutors(params?: any) {
    const response = await this.api.get('/tutors', { params });
    return response.data;
  }

  async getTutorById(id: string) {
    const response = await this.api.get(`/tutors/${id}`);
    return response.data;
  }

  async updateTutor(id: string, data: any) {
    const response = await this.api.put(`/tutors/${id}`, data);
    return response.data;
  }

  // Pets
  async createPet(data: any) {
    const response = await this.api.post('/pets', data);
    return response.data;
  }

  async getPets(tutorId?: string) {
    const response = await this.api.get('/pets', { params: { tutorId } });
    return response.data;
  }

  async getPetById(id: string) {
    const response = await this.api.get(`/pets/${id}`);
    return response.data;
  }

  async updatePet(id: string, data: any) {
    const response = await this.api.put(`/pets/${id}`, data);
    return response.data;
  }

  // Appointments
  async createAppointment(data: any) {
    const response = await this.api.post('/appointments', data);
    return response.data;
  }

  async getAppointments(filters?: any) {
    const response = await this.api.get('/appointments', { params: filters });
    return response.data;
  }

  async getAppointmentById(id: string) {
    const response = await this.api.get(`/appointments/${id}`);
    return response.data;
  }

  async updateAppointment(id: string, data: any) {
    const response = await this.api.put(`/appointments/${id}`, data);
    return response.data;
  }

  async updateAppointmentStatus(id: string, status: string) {
    const response = await this.api.patch(`/appointments/${id}/status`, { status });
    return response.data;
  }

  async updateAppointmentStage(id: string, stage: string) {
    const response = await this.api.patch(`/appointments/${id}/stage`, { stage });
    return response.data;
  }

  async cancelAppointment(id: string, reason?: string) {
    const response = await this.api.post(`/appointments/${id}/cancel`, { reason });
    return response.data;
  }

  // Chat
  async sendChatMessage(message: string) {
    const response = await this.api.post('/webhooks/n8n/chat', { 
      userId: JSON.parse(localStorage.getItem('user') || '{}').id,
      message 
    });
    return response.data;
  }
}

export default new ApiService();

