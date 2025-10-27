import prisma from '../config/database';
import { AppError } from '../middlewares/error.middleware';
import { PaginationParams, PaginatedResponse } from '../types';

class TutorService {
  async getAll(params: PaginationParams): Promise<PaginatedResponse<any>> {
    const { page = 1, limit = 10, sortBy = 'createdAt', sortOrder = 'desc' } = params;
    const skip = (page - 1) * limit;

    const [tutors, total] = await Promise.all([
      prisma.tutor.findMany({
        skip,
        take: limit,
        orderBy: { [sortBy]: sortOrder },
        include: {
          user: {
            select: {
              id: true,
              email: true,
              firstName: true,
              lastName: true,
              phone: true,
              status: true,
            },
          },
          pets: {
            select: {
              id: true,
              name: true,
              species: true,
              breed: true,
            },
          },
          _count: {
            select: {
              pets: true,
              appointments: true,
            },
          },
        },
      }),
      prisma.tutor.count(),
    ]);

    return {
      data: tutors,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getById(id: string) {
    const tutor = await prisma.tutor.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            phone: true,
            profilePic: true,
            status: true,
            createdAt: true,
          },
        },
        pets: true,
        appointments: {
          include: {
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
          orderBy: {
            appointmentDate: 'desc',
          },
          take: 10,
        },
      },
    });

    if (!tutor) {
      throw new AppError('Tutor não encontrado', 404);
    }

    return tutor;
  }

  async update(id: string, data: any) {
    const tutor = await prisma.tutor.findUnique({
      where: { id },
    });

    if (!tutor) {
      throw new AppError('Tutor não encontrado', 404);
    }

    const updated = await prisma.tutor.update({
      where: { id },
      data: {
        address: data.address,
        city: data.city,
        zipcode: data.zipcode,
        cpf: data.cpf,
        user: {
          update: {
            firstName: data.firstName,
            lastName: data.lastName,
            phone: data.phone,
          },
        },
      },
      include: {
        user: true,
      },
    });

    return updated;
  }

  async delete(id: string) {
    const tutor = await prisma.tutor.findUnique({
      where: { id },
      include: {
        _count: {
          select: {
            pets: true,
            appointments: true,
          },
        },
      },
    });

    if (!tutor) {
      throw new AppError('Tutor não encontrado', 404);
    }

    if (tutor._count.pets > 0 || tutor._count.appointments > 0) {
      throw new AppError(
        'Não é possível excluir tutor com pets ou agendamentos cadastrados',
        400
      );
    }

    await prisma.tutor.delete({
      where: { id },
    });

    return { message: 'Tutor excluído com sucesso' };
  }
}

export default new TutorService();

