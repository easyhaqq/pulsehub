import { Request, Response, NextFunction } from 'express';
import { readSession } from '../session';

export interface AuthRequest extends Request {
  userId?: number;
  username?: string;
}

export function requireAuth(req: AuthRequest, res: Response, next: NextFunction) {
  const cookie = req.cookies?.pulsehub_session;
  if (!cookie) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const session = readSession(cookie);
  if (!session) {
    res.clearCookie('pulsehub_session');
    return res.status(401).json({ error: 'Invalid session' });
  }

  req.userId = session.userId;
  req.username = session.username;
  next();
}
