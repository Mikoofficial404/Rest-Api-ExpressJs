const express = require('express');
const { taskControllers } = require('../controller');
const { withValidator, withAuth } = require('../middleware');
const config = require('../config');
const { schemaAddTask, schemaUpdateTask, schemaTaskId } = require('../model');
const taskRouter = express.Router();

const auth = withAuth(config.tokenSecret());
taskRouter.get('/', auth, taskControllers.getAll);
taskRouter.post(
  '/',
  withValidator(schemaAddTask),
  auth,
  taskControllers.createPost
);
taskRouter.put(
  '/:id',
  withValidator(schemaUpdateTask), // validasi body
  withValidator(schemaTaskId, true),
  auth, // validasi params
  taskControllers.updatePost
);

taskRouter.delete(
  '/:id',
  withValidator(schemaTaskId, true),
  auth,
  taskControllers.deletePost
);

module.exports = taskRouter;
