import { Router } from 'express';
import appointmentController from '../controllers/appointment.controller';
import { authenticate, authorize } from '../middlewares/auth.middleware';

const router = Router();

// Todas as rotas requerem autenticação
router.use(authenticate);

/**
 * @route   POST /api/appointments
 * @desc    Criar novo agendamento
 * @access  Private (admin, attendant, tutor)
 */
router.post('/', authorize('admin', 'attendant', 'tutor'), appointmentController.create);

/**
 * @route   GET /api/appointments
 * @desc    Listar agendamentos (com filtros)
 * @access  Private
 */
router.get('/', appointmentController.getAll);

/**
 * @route   GET /api/appointments/:id
 * @desc    Obter agendamento por ID
 * @access  Private
 */
router.get('/:id', appointmentController.getById);

/**
 * @route   PUT /api/appointments/:id
 * @desc    Atualizar agendamento
 * @access  Private (admin, attendant)
 */
router.put('/:id', authorize('admin', 'attendant'), appointmentController.update);

/**
 * @route   PATCH /api/appointments/:id/status
 * @desc    Atualizar status do agendamento
 * @access  Private (admin, vet, attendant)
 */
router.patch('/:id/status', authorize('admin', 'vet', 'attendant'), appointmentController.updateStatus);

/**
 * @route   PATCH /api/appointments/:id/stage
 * @desc    Atualizar etapa do agendamento
 * @access  Private (admin, vet, attendant)
 */
router.patch('/:id/stage', authorize('admin', 'vet', 'attendant'), appointmentController.updateStage);

/**
 * @route   POST /api/appointments/:id/cancel
 * @desc    Cancelar agendamento
 * @access  Private (admin, attendant, tutor - próprio)
 */
router.post('/:id/cancel', appointmentController.cancel);

export default router;

