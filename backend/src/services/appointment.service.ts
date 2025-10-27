import prisma from '../config/database';
import { AppError } from '../middlewares/error.middleware';
import { AppointmentStatus, AppointmentStage } from '@prisma/client';

class AppointmentService {
  async create(data: any) {
    // Validar se tutor, pet e veterinário existem
    const [tutor, pet, veterinarian] = await Promise.all([
      prisma.tutor.findUnique({ where: { id: data.tutorId } }),
      prisma.pet.findUnique({ where: { id: data.petId } }),
      prisma.veterinarian.findUnique({ where: { id: data.veterinarianId } }),
    ]);

    if (!tutor) throw new AppError('Tutor não encontrado', 404);
    if (!pet) throw new AppError('Pet não encontrado', 404);
    if (!veterinarian) throw new AppError('Veterinário não encontrado', 404);

    // Verificar se o pet pertence ao tutor
    if (pet.tutorId !== data.tutorId) {
      throw new AppError('Pet não pertence ao tutor informado', 400);
    }

    // Verificar conflitos de horário
    const conflictingAppointment = await prisma.appointment.findFirst({
      where: {
        veterinarianId: data.veterinarianId,
        appointmentDate: new Date(data.appointmentDate),
        startTime: data.startTime,
        status: {
          notIn: ['CANCELLED', 'NO_SHOW'],
        },
      },
    });

    if (conflictingAppointment) {
      throw new AppError('Horário já agendado para este veterinário', 400);
    }

    const appointment = await prisma.appointment.create({
      data: {
        tutorId: data.tutorId,
        petId: data.petId,
        veterinarianId: data.veterinarianId,
        appointmentDate: new Date(data.appointmentDate),
        startTime: data.startTime,
        endTime: data.endTime,
        type: data.type,
        reason: data.reason,
        notes: data.notes,
        status: 'SCHEDULED',
        stage: 'PRE_ATTENDANCE',
      },
      include: {
        tutor: {
          include: {
            user: {
              select: {
                firstName: true,
                lastName: true,
                email: true,
                phone: true,
              },
            },
          },
        },
        pet: true,
        veterinarian: {
          include: {
            user: {
              select: {
                firstName: true,
                lastName: true,
              },
            },
          },
        },
      },
    });

    return appointment;
  }

  async getAll(filters?: any) {
    const where: any = {};

    if (filters?.tutorId) where.tutorId = filters.tutorId;
    if (filters?.veterinarianId) where.veterinarianId = filters.veterinarianId;
    if (filters?.status) where.status = filters.status;
    if (filters?.stage) where.stage = filters.stage;
    if (filters?.startDate && filters?.endDate) {
      where.appointmentDate = {
        gte: new Date(filters.startDate),
        lte: new Date(filters.endDate),
      };
    }

    const appointments = await prisma.appointment.findMany({
      where,
      include: {
        tutor: {
          include: {
            user: {
              select: {
                firstName: true,
                lastName: true,
                phone: true,
              },
            },
          },
        },
        pet: {
          select: {
            name: true,
            species: true,
            breed: true,
          },
        },
        veterinarian: {
          include: {
            user: {
              select: {
                firstName: true,
                lastName: true,
              },
            },
          },
        },
      },
      orderBy: {
        appointmentDate: 'asc',
      },
    });

    return appointments;
  }

  async getById(id: string) {
    const appointment = await prisma.appointment.findUnique({
      where: { id },
      include: {
        tutor: {
          include: {
            user: true,
          },
        },
        pet: true,
        veterinarian: {
          include: {
            user: true,
          },
        },
        consultation: true,
      },
    });

    if (!appointment) {
      throw new AppError('Agendamento não encontrado', 404);
    }

    return appointment;
  }

  async update(id: string, data: any) {
    const appointment = await prisma.appointment.findUnique({
      where: { id },
    });

    if (!appointment) {
      throw new AppError('Agendamento não encontrado', 404);
    }

    const updated = await prisma.appointment.update({
      where: { id },
      data: {
        appointmentDate: data.appointmentDate
          ? new Date(data.appointmentDate)
          : undefined,
        startTime: data.startTime,
        endTime: data.endTime,
        type: data.type,
        status: data.status,
        stage: data.stage,
        reason: data.reason,
        notes: data.notes,
      },
      include: {
        tutor: {
          include: {
            user: true,
          },
        },
        pet: true,
        veterinarian: {
          include: {
            user: true,
          },
        },
      },
    });

    return updated;
  }

  async updateStatus(id: string, status: AppointmentStatus) {
    const appointment = await prisma.appointment.findUnique({
      where: { id },
    });

    if (!appointment) {
      throw new AppError('Agendamento não encontrado', 404);
    }

    const updated = await prisma.appointment.update({
      where: { id },
      data: { status },
    });

    return updated;
  }

  async updateStage(id: string, stage: AppointmentStage) {
    const appointment = await prisma.appointment.findUnique({
      where: { id },
    });

    if (!appointment) {
      throw new AppError('Agendamento não encontrado', 404);
    }

    const updated = await prisma.appointment.update({
      where: { id },
      data: { stage },
    });

    return updated;
  }

  async cancel(id: string, reason?: string) {
    const appointment = await prisma.appointment.findUnique({
      where: { id },
    });

    if (!appointment) {
      throw new AppError('Agendamento não encontrado', 404);
    }

    if (appointment.status === 'COMPLETED') {
      throw new AppError('Não é possível cancelar agendamento já concluído', 400);
    }

    const updated = await prisma.appointment.update({
      where: { id },
      data: {
        status: 'CANCELLED',
        notes: reason ? `${appointment.notes || ''}\nMotivo do cancelamento: ${reason}` : appointment.notes,
      },
    });

    return updated;
  }
}

export default new AppointmentService();

