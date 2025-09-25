const config = require('../config');

const { TaskController } = require('./TaskController');
const { TaskRepository } = require('../model');

const { UserController } = require('./UserController');
const { UserRepository } = require('../model/TaskUser');

const userRepo = new UserRepository();
const UserControllers = new UserController(userRepo, config);

const taskRepo = new TaskRepository();
const taskControllers = new TaskController(taskRepo);

module.exports = {
  taskControllers,
  UserControllers,
};
