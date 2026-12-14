import { Router } from 'express';
import { requireAuth } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';
import {
  addListItemHandler,
  createListHandler,
  getListsHandler,
  removeListItemHandler,
} from './lists.controller.js';
import {
  addListItemSchema,
  createListSchema,
  listIdParamsSchema,
  listItemParamsSchema,
} from './lists.schema.js';

const listsRouter = Router();

listsRouter.use(requireAuth);

listsRouter.get('/', getListsHandler);
listsRouter.post('/', validate(createListSchema), createListHandler);
listsRouter.post(
  '/:id/items',
  validate(listIdParamsSchema, 'params'),
  validate(addListItemSchema),
  addListItemHandler,
);
listsRouter.delete(
  '/:id/items/:articleId',
  validate(listItemParamsSchema, 'params'),
  removeListItemHandler,
);

export { listsRouter };

