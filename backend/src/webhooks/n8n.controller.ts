import { Request, Response } from 'express';
import prisma from '../config/database';
import n8nService from '../services/n8n.service';
import 'express-async-errors';

class N8nWebhookController {
  /**
   * Webhook: Receber dados de pré-atendimento do N8n
   * POST /api/webhooks/n8n/pre-atendimento
   */
  async preAttendance(req: Request, res: Response): Promise<void> {
    const { appointmentId, data } = req.body;

    // Processar dados recebidos do N8n
    if (appointmentId) {
      await prisma.appointment.update({
        where: { id: appointmentId },
        data: {
          stage: 'PRE_ATTENDANCE',
          notes: data?.notes || undefined,
        },
      });
    }

    res.status(200).json({
      success: true,
      message: 'Dados de pré-atendimento recebidos',
    });
  }

  /**
   * Webhook: Receber dados de consulta do N8n
   * POST /api/webhooks/n8n/consulta
   */
  async consultation(req: Request, res: Response): Promise<void> {
    const { appointmentId, consultationData } = req.body;

    // Processar dados da consulta
    if (appointmentId && consultationData) {
      // Atualizar ou criar consulta
      await prisma.consultation.upsert({
        where: { appointmentId },
        update: {
          notes: consultationData.notes,
          diagnosis: consultationData.diagnosis,
        },
        create: {
          appointmentId,
          petId: consultationData.petId,
          veterinarianId: consultationData.veterinarianId,
          consultationDate: new Date(),
          chiefComplaint: consultationData.chiefComplaint,
          symptoms: consultationData.symptoms || [],
        },
      });
    }

    res.status(200).json({
      success: true,
      message: 'Dados de consulta recebidos',
    });
  }

  /**
   * Webhook: Receber dados financeiros do N8n
   * POST /api/webhooks/n8n/financeiro
   */
  async financial(req: Request, res: Response): Promise<void> {
    const { type, data } = req.body;

    if (type === 'payment_confirmation') {
      // Processar confirmação de pagamento
      if (data.paymentId) {
        await prisma.payment.update({
          where: { id: data.paymentId },
          data: {
            status: 'COMPLETED',
            transactionId: data.transactionId,
          },
        });
      }
    }

    res.status(200).json({
      success: true,
      message: 'Dados financeiros recebidos',
    });
  }

  /**
   * Webhook: Receber dados de marketing do N8n
   * POST /api/webhooks/n8n/marketing
   */
  async marketing(req: Request, res: Response): Promise<void> {
    const { campaign, data } = req.body;

    // Processar dados de campanha de marketing
    console.log('Campanha de marketing recebida:', campaign, data);

    res.status(200).json({
      success: true,
      message: 'Dados de marketing recebidos',
    });
  }

  /**
   * Webhook: Chat IA - Enviar mensagem
   * POST /api/webhooks/n8n/chat
   */
  async chat(req: Request, res: Response): Promise<void> {
    const { userId, message } = req.body;

    if (!userId || !message) {
      res.status(400).json({
        success: false,
        error: 'userId e message são obrigatórios',
      });
      return;
    }

    // Salvar mensagem do usuário
    await prisma.chatMessage.create({
      data: {
        userId,
        message,
        isFromAI: false,
      },
    });

    // Enviar para N8n e obter resposta da IA
    const aiResponse = await n8nService.sendChatMessage(userId, message);

    // Salvar resposta da IA
    if (aiResponse.success) {
      await prisma.chatMessage.create({
        data: {
          userId,
          message: aiResponse.response,
          isFromAI: true,
        },
      });
    }

    res.status(200).json({
      success: true,
      data: {
        response: aiResponse.response,
      },
    });
  }

  /**
   * Webhook: Cadastrar cliente e pet via N8n
   * POST /api/webhooks/n8n/cadastrar-cliente-pet
   */
  async registerClientPet(req: Request, res: Response): Promise<void> {
    const { tutorData, petData } = req.body;

    try {
      // Criar usuário e tutor
      const user = await prisma.user.create({
        data: {
          email: tutorData.email,
          password: tutorData.password, // Já deve vir hasheado do N8n
          firstName: tutorData.firstName,
          lastName: tutorData.lastName,
          phone: tutorData.phone,
          roleId: tutorData.roleId,
        },
      });

      const tutor = await prisma.tutor.create({
        data: {
          userId: user.id,
          address: tutorData.address,
          city: tutorData.city,
          zipcode: tutorData.zipcode,
          cpf: tutorData.cpf,
        },
      });

      // Criar pet
      const pet = await prisma.pet.create({
        data: {
          tutorId: tutor.id,
          name: petData.name,
          species: petData.species,
          breed: petData.breed,
          gender: petData.gender,
          birthDate: petData.birthDate ? new Date(petData.birthDate) : null,
          weight: petData.weight,
        },
      });

      // Notificar N8n sobre novo tutor
      await n8nService.notifyNewTutor({
        tutorId: tutor.id,
        userId: user.id,
        email: user.email,
        name: `${user.firstName} ${user.lastName}`,
      });

      res.status(201).json({
        success: true,
        message: 'Cliente e pet cadastrados com sucesso',
        data: {
          tutor,
          pet,
        },
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        error: error.message,
      });
    }
  }
}

export default new N8nWebhookController();

