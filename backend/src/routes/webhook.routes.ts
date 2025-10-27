import { Router } from 'express';
import n8nWebhookController from '../webhooks/n8n.controller';

const router = Router();

/**
 * Webhooks N8n - Endpoints para integração
 * Nota: Estas rotas podem ser protegidas com API Key se necessário
 */

/**
 * @route   POST /api/webhooks/n8n/pre-atendimento
 * @desc    Receber dados de pré-atendimento do N8n
 * @access  N8n
 */
router.post('/n8n/pre-atendimento', n8nWebhookController.preAttendance);

/**
 * @route   POST /api/webhooks/n8n/consulta
 * @desc    Receber dados de consulta do N8n
 * @access  N8n
 */
router.post('/n8n/consulta', n8nWebhookController.consultation);

/**
 * @route   POST /api/webhooks/n8n/financeiro
 * @desc    Receber dados financeiros do N8n
 * @access  N8n
 */
router.post('/n8n/financeiro', n8nWebhookController.financial);

/**
 * @route   POST /api/webhooks/n8n/marketing
 * @desc    Receber dados de marketing do N8n
 * @access  N8n
 */
router.post('/n8n/marketing', n8nWebhookController.marketing);

/**
 * @route   POST /api/webhooks/n8n/chat
 * @desc    Chat com IA via N8n
 * @access  N8n
 */
router.post('/n8n/chat', n8nWebhookController.chat);

/**
 * @route   POST /api/webhooks/n8n/cadastrar-cliente-pet
 * @desc    Cadastrar cliente e pet via N8n
 * @access  N8n
 */
router.post('/n8n/cadastrar-cliente-pet', n8nWebhookController.registerClientPet);

export default router;

