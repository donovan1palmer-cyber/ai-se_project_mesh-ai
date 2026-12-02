import type { Request, Response } from 'express';

export const getChats = (_req: Request, res: Response): void => {
  res.status(200).json({ success: true, data: {}, error: null });
};

export const postChat = (_req: Request, res: Response): void => {
  res.status(201).json({ success: true, data: {}, error: null });
};

export const getChatById = (_req: Request, res: Response): void => {
  res.status(200).json({ success: true, data: {}, error: null });
};

export const deleteChat = (_req: Request, res: Response): void => {
  res.status(204).end();
};

export const postChatMessage = (_req: Request, res: Response): void => {
  res.status(201).json({ success: true, data: {}, error: null });
};
