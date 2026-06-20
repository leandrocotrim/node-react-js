const { Router } = require('express');
const { list, getById, create, update, remove } = require('../../controllers/task.controller');
const { authMiddleware } = require('../../middleware/auth.middleware');
const { validateBody, validateQuery } = require('../../middleware/validate.middleware');
const { schemas } = require('@taskboard/shared');

const router = Router();

router.use(authMiddleware);

router.get('/', validateQuery(schemas.TaskQuerySchema), list);
router.get('/:id', getById);
router.post('/', validateBody(schemas.CreateTaskSchema), create);
router.patch('/:id', validateBody(schemas.UpdateTaskSchema), update);
router.delete('/:id', remove);

module.exports = router;
