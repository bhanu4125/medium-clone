import { Router } from 'express';
import { validate } from '../../middleware/validate.js';
import { searchHandler } from './search.controller.js';
import { searchQuerySchema } from './search.schema.js';

const searchRouter = Router();

searchRouter.get('/', validate(searchQuerySchema, 'query'), searchHandler);

export { searchRouter };

