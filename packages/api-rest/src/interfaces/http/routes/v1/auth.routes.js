const { Router } = require('express');
const { register, login, me } = require('../../controllers/auth.controller');
const { authMiddleware } = require('../../middleware/auth.middleware');
const { validateBody } = require('../../middleware/validate.middleware');
const { schemas } = require('@taskboard/shared');

const router = Router();

router.post('/register', validateBody(schemas.RegisterSchema), register);
router.post('/login', validateBody(schemas.LoginSchema), login);
router.get('/me', authMiddleware, me);

module.exports = router;
