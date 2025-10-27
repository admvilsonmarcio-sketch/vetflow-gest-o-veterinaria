import { Request, Response } from 'express';
import appointmentService from '../services/appointment.service';
import 'express-async-errors';

class AppointmentController {
  async create(req: Request, res: Response): Promise<void> {
    const appointment = await appointmentService.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Agendamento criado com sucesso',
      data: appointment,
    });
  }

  async getAll(req: Request, res: Response): Promise<void> {
    const filters = {
      tutorId: req.query.tutorId as string,
      veterinarianId: req.query.veterinarianId as string,
      status: req.query.status as string,
      stage: req.query.stage as string,
      startDate: req.query.startDate as string,
      endDate: req.query.endDate as string,
    };

    const appointments = await appointmentService.getAll(filters);

    res.status(200).json({
      success: true,
      data: appointments,
    });
  }

  async getById(req: Request, res: Response): Promise<void> {
    const { id } = req.params;
    const appointment = await appointmentService.getById(id);

    res.status(200).json({
      success: true,
      data: appointment,
    });
  }

  async update(req: Request, res: Response): Promise<void> {
    const { id } = req.params;
    const appointment = await appointmentService.update(id, req.body);

    res.status(200).json({
      success: true,
      message: 'Agendamento atualizado com sucesso',
      data: appointment,
    });
  }

  async updateStatus(req: Request, res: Response): Promise<void> {
    const { id } = req.params;
    const { status } = req.body;
    const appointment = await appointmentService.updateStatus(id, status);

    res.status(200).json({
      success: true,
      message: 'Status atualizado com sucesso',
      data: appointment,
    });
  }

  async updateStage(req: Request, res: Response): Promise<void> {
    const { id } = req.params;
    const { stage } = req.body;
    const appointment = await appointmentService.updateStage(id, stage);

    res.status(200).json({
      success: true,
      message: 'Etapa atualizada com sucesso',
      data: appointment,
    });
  }

  async cancel(req: Request, res: Response): Promise<void> {
    const { id } = req.params;
    const { reason } = req.body;
    const appointment = await appointmentService.cancel(id, reason);

    res.status(200).json({
      success: true,
      message: 'Agendamento cancelado com sucesso',
      data: appointment,
    });
  }
}

export default new AppointmentController();

