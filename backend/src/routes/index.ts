import { Router } from 'express';
import authRoutes from './auth.routes';
import tutorRoutes from './tutor.routes';
import petRoutes from './pet.routes';
import appointmentRoutes from './appointment.routes';
import webhookRoutes from './webhook.routes';

const router = Router();

// Rotas da API
router.use('/auth', authRoutes);
router.use('/tutors', tutorRoutes);
router.use('/pets', petRoutes);
router.use('/appointments', appointmentRoutes);
router.use('/webhooks', webhookRoutes);

// Health check
router.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'VetFlow API está funcionando',
    timestamp: new Date().toISOString(),
  });
});

export default router;

