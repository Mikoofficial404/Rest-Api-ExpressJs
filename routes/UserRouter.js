const express = require('express');

const { UserControllers } = require('../controller');
const { withValidator } = require('../middleware');
const { schemaUser } = require('../model');

const userRouter = express.Router();

userRouter.post(
  '/register',
  withValidator(schemaUser),
  UserControllers.register
);
userRouter.post('/login', withValidator(schemaUser), UserControllers.login);

module.exports = userRouter;
