import { Router } from 'express';
import petController from '../controllers/pet.controller';
import { authenticate, authorize } from '../middlewares/auth.middleware';

const router = Router();

// Todas as rotas requerem autenticação
router.use(authenticate);

/**
 * @route   POST /api/pets
 * @desc    Cadastrar novo pet
 * @access  Private (admin, tutor)
 */
router.post('/', authorize('admin', 'tutor', 'attendant'), petController.create);

/**
 * @route   GET /api/pets
 * @desc    Listar todos os pets (com filtro opcional por tutor)
 * @access  Private
 */
router.get('/', petController.getAll);

/**
 * @route   GET /api/pets/:id
 * @desc    Obter pet por ID
 * @access  Private
 */
router.get('/:id', petController.getById);

/**
 * @route   PUT /api/pets/:id
 * @desc    Atualizar pet
 * @access  Private (admin, tutor - próprio pet)
 */
router.put('/:id', authorize('admin', 'tutor', 'vet'), petController.update);

/**
 * @route   DELETE /api/pets/:id
 * @desc    Desativar pet
 * @access  Private (admin, tutor - próprio pet)
 */
router.delete('/:id', authorize('admin', 'tutor'), petController.delete);

export default router;

