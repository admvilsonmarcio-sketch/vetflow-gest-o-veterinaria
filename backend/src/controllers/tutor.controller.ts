import { Request, Response } from 'express';
import tutorService from '../services/tutor.service';
import 'express-async-errors';

class TutorController {
  async getAll(req: Request, res: Response): Promise<void> {
    const { page = 1, limit = 10, sortBy, sortOrder } = req.query;

    const result = await tutorService.getAll({
      page: Number(page),
      limit: Number(limit),
      sortBy: sortBy as string,
      sortOrder: sortOrder as 'asc' | 'desc',
    });

    res.status(200).json({
      success: true,
      data: result.data,
      pagination: result.pagination,
    });
  }

  async getById(req: Request, res: Response): Promise<void> {
    const { id } = req.params;
    const tutor = await tutorService.getById(id);

    res.status(200).json({
      success: true,
      data: tutor,
    });
  }

  async update(req: Request, res: Response): Promise<void> {
    const { id } = req.params;
    const tutor = await tutorService.update(id, req.body);

    res.status(200).json({
      success: true,
      message: 'Tutor atualizado com sucesso',
      data: tutor,
    });
  }

  async delete(req: Request, res: Response): Promise<void> {
    const { id } = req.params;
    await tutorService.delete(id);

    res.status(200).json({
      success: true,
      message: 'Tutor excluído com sucesso',
    });
  }
}

export default new TutorController();

