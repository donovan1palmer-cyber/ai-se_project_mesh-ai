import { Router } from 'express';
import {
  deleteChat,
  getChatById,
  getChats,
  postChat,
  postChatMessage,
} from '../controllers/chats.js';

const chatsRouter = Router();

chatsRouter.get('/', getChats);
chatsRouter.post('/', postChat);
chatsRouter.get('/:id', getChatById);
chatsRouter.delete('/:id', deleteChat);
chatsRouter.post('/:id/messages', postChatMessage);

export { chatsRouter };
