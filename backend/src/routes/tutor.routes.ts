import { Router } from 'express';
import tutorController from '../controllers/tutor.controller';
import { authenticate, authorize } from '../middlewares/auth.middleware';

const router = Router();

// Todas as rotas requerem autenticação
router.use(authenticate);

/**
 * @route   GET /api/tutors
 * @desc    Listar todos os tutores
 * @access  Private (admin, vet, attendant)
 */
router.get('/', authorize('admin', 'vet', 'attendant'), tutorController.getAll);

/**
 * @route   GET /api/tutors/:id
 * @desc    Obter tutor por ID
 * @access  Private (admin, vet, attendant, tutor - próprio)
 */
router.get('/:id', tutorController.getById);

/**
 * @route   PUT /api/tutors/:id
 * @desc    Atualizar tutor
 * @access  Private (admin, tutor - próprio)
 */
router.put('/:id', authorize('admin', 'tutor'), tutorController.update);

/**
 * @route   DELETE /api/tutors/:id
 * @desc    Excluir tutor
 * @access  Private (admin)
 */
router.delete('/:id', authorize('admin'), tutorController.delete);

export default router;

