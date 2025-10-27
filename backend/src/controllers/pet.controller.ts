import { Request, Response } from 'express';
import petService from '../services/pet.service';
import 'express-async-errors';

class PetController {
  async create(req: Request, res: Response): Promise<void> {
    const pet = await petService.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Pet cadastrado com sucesso',
      data: pet,
    });
  }

  async getAll(req: Request, res: Response): Promise<void> {
    const { tutorId } = req.query;
    const pets = await petService.getAll(tutorId as string);

    res.status(200).json({
      success: true,
      data: pets,
    });
  }

  async getById(req: Request, res: Response): Promise<void> {
    const { id } = req.params;
    const pet = await petService.getById(id);

    res.status(200).json({
      success: true,
      data: pet,
    });
  }

  async update(req: Request, res: Response): Promise<void> {
    const { id } = req.params;
    const pet = await petService.update(id, req.body);

    res.status(200).json({
      success: true,
      message: 'Pet atualizado com sucesso',
      data: pet,
    });
  }

  async delete(req: Request, res: Response): Promise<void> {
    const { id } = req.params;
    await petService.delete(id);

    res.status(200).json({
      success: true,
      message: 'Pet desativado com sucesso',
    });
  }
}

export default new PetController();

