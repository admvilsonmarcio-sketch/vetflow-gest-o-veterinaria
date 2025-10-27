import { Request, Response } from 'express';
import { AuthRequest } from '../types';
import authService from '../services/auth.service';
import 'express-async-errors';

class AuthController {
  async register(req: Request, res: Response): Promise<void> {
    const result = await authService.register(req.body);

    res.status(201).json({
      success: true,
      message: 'Usuário registrado com sucesso',
      data: result,
    });
  }

  async login(req: Request, res: Response): Promise<void> {
    const result = await authService.login(req.body);

    res.status(200).json({
      success: true,
      message: 'Login realizado com sucesso',
      data: result,
    });
  }

  async getProfile(req: AuthRequest, res: Response): Promise<void> {
    if (!req.user) {
      res.status(401).json({
        success: false,
        error: 'Usuário não autenticado',
      });
      return;
    }

    const profile = await authService.getProfile(req.user.id);

    res.status(200).json({
      success: true,
      data: profile,
    });
  }

  async logout(req: AuthRequest, res: Response): Promise<void> {
    // Implementar lógica de logout se necessário (ex: blacklist de tokens)
    res.status(200).json({
      success: true,
      message: 'Logout realizado com sucesso',
    });
  }
}

export default new AuthController();

