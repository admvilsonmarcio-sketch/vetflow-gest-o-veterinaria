import axios from 'axios';

const N8N_WEBHOOK_URL = process.env.N8N_WEBHOOK_URL || '';
const N8N_API_KEY = process.env.N8N_API_KEY || '';

interface N8nPayload {
  event: string;
  data: any;
  timestamp: string;
}

class N8nService {
  private async sendWebhook(endpoint: string, payload: N8nPayload) {
    try {
      const response = await axios.post(`${N8N_WEBHOOK_URL}${endpoint}`, payload, {
        headers: {
          'Content-Type': 'application/json',
          'X-API-Key': N8N_API_KEY,
        },
        timeout: 10000,
      });

      return {
        success: true,
        data: response.data,
      };
    } catch (error: any) {
      console.error(`Erro ao enviar webhook para N8n (${endpoint}):`, error.message);
      return {
        success: false,
        error: error.message,
      };
    }
  }

  // Webhook: Pré-atendimento
  async notifyPreAttendance(appointmentData: any) {
    return await this.sendWebhook('/pre-atendimento', {
      event: 'pre_attendance',
      data: appointmentData,
      timestamp: new Date().toISOString(),
    });
  }

  // Webhook: Consulta iniciada
  async notifyConsultationStarted(consultationData: any) {
    return await this.sendWebhook('/consulta', {
      event: 'consultation_started',
      data: consultationData,
      timestamp: new Date().toISOString(),
    });
  }

  // Webhook: Consulta concluída
  async notifyConsultationCompleted(consultationData: any) {
    return await this.sendWebhook('/consulta', {
      event: 'consultation_completed',
      data: consultationData,
      timestamp: new Date().toISOString(),
    });
  }

  // Webhook: Financeiro (pagamento)
  async notifyPayment(paymentData: any) {
    return await this.sendWebhook('/financeiro', {
      event: 'payment_received',
      data: paymentData,
      timestamp: new Date().toISOString(),
    });
  }

  // Webhook: Financeiro (fatura gerada)
  async notifyInvoiceGenerated(invoiceData: any) {
    return await this.sendWebhook('/financeiro', {
      event: 'invoice_generated',
      data: invoiceData,
      timestamp: new Date().toISOString(),
    });
  }

  // Webhook: Marketing (novo cliente)
  async notifyNewTutor(tutorData: any) {
    return await this.sendWebhook('/marketing', {
      event: 'new_tutor',
      data: tutorData,
      timestamp: new Date().toISOString(),
    });
  }

  // Webhook: Marketing (lembrete de vacina)
  async notifyVaccineReminder(vaccineData: any) {
    return await this.sendWebhook('/marketing', {
      event: 'vaccine_reminder',
      data: vaccineData,
      timestamp: new Date().toISOString(),
    });
  }

  // Webhook: Marketing (lembrete de consulta)
  async notifyAppointmentReminder(appointmentData: any) {
    return await this.sendWebhook('/marketing', {
      event: 'appointment_reminder',
      data: appointmentData,
      timestamp: new Date().toISOString(),
    });
  }

  // Chat IA - Enviar mensagem
  async sendChatMessage(userId: string, message: string) {
    try {
      const response = await axios.post(
        `${N8N_WEBHOOK_URL}/chat`,
        {
          userId,
          message,
          timestamp: new Date().toISOString(),
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'X-API-Key': N8N_API_KEY,
          },
          timeout: 30000, // 30 segundos para resposta da IA
        }
      );

      return {
        success: true,
        response: response.data.response || 'Desculpe, não consegui processar sua mensagem.',
      };
    } catch (error: any) {
      console.error('Erro ao enviar mensagem para chat IA:', error.message);
      return {
        success: false,
        response: 'Desculpe, estou com problemas técnicos no momento. Tente novamente mais tarde.',
      };
    }
  }
}

export default new N8nService();

