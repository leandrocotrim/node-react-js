const { Router } = require('express');
const { list, getById, create, update, remove } = require('../../controllers/board.controller');
const { authMiddleware } = require('../../middleware/auth.middleware');
const { validateBody } = require('../../middleware/validate.middleware');
const { schemas } = require('@taskboard/shared');

const router = Router();

router.use(authMiddleware);

router.get('/', list);
router.get('/:id', getById);
router.post('/', validateBody(schemas.CreateBoardSchema), create);
router.patch('/:id', validateBody(schemas.UpdateBoardSchema), update);
router.delete('/:id', remove);

module.exports = router;
