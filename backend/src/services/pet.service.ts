import prisma from '../config/database';
import { AppError } from '../middlewares/error.middleware';

class PetService {
  async create(data: any) {
    const tutor = await prisma.tutor.findUnique({
      where: { id: data.tutorId },
    });

    if (!tutor) {
      throw new AppError('Tutor não encontrado', 404);
    }

    const pet = await prisma.pet.create({
      data: {
        tutorId: data.tutorId,
        name: data.name,
        species: data.species,
        breed: data.breed,
        gender: data.gender,
        birthDate: data.birthDate ? new Date(data.birthDate) : null,
        weight: data.weight,
        color: data.color,
        microchip: data.microchip,
        notes: data.notes,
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
      },
    });

    return pet;
  }

  async getAll(tutorId?: string) {
    const where = tutorId ? { tutorId, isActive: true } : { isActive: true };

    const pets = await prisma.pet.findMany({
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
        _count: {
          select: {
            appointments: true,
            consultations: true,
            vaccines: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return pets;
  }

  async getById(id: string) {
    const pet = await prisma.pet.findUnique({
      where: { id },
      include: {
        tutor: {
          include: {
            user: true,
          },
        },
        appointments: {
          include: {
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
        },
        consultations: {
          include: {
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
            consultationDate: 'desc',
          },
        },
        vaccines: {
          orderBy: {
            applicationDate: 'desc',
          },
        },
      },
    });

    if (!pet) {
      throw new AppError('Pet não encontrado', 404);
    }

    return pet;
  }

  async update(id: string, data: any) {
    const pet = await prisma.pet.findUnique({
      where: { id },
    });

    if (!pet) {
      throw new AppError('Pet não encontrado', 404);
    }

    const updated = await prisma.pet.update({
      where: { id },
      data: {
        name: data.name,
        species: data.species,
        breed: data.breed,
        gender: data.gender,
        birthDate: data.birthDate ? new Date(data.birthDate) : undefined,
        weight: data.weight,
        color: data.color,
        microchip: data.microchip,
        notes: data.notes,
        isActive: data.isActive,
      },
      include: {
        tutor: {
          include: {
            user: true,
          },
        },
      },
    });

    return updated;
  }

  async delete(id: string) {
    const pet = await prisma.pet.findUnique({
      where: { id },
    });

    if (!pet) {
      throw new AppError('Pet não encontrado', 404);
    }

    // Soft delete
    await prisma.pet.update({
      where: { id },
      data: { isActive: false },
    });

    return { message: 'Pet desativado com sucesso' };
  }
}

export default new PetService();

