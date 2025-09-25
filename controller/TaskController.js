const { STATUS_CODES } = require('node:http');
const { TaskRepository } = require('../model/TaskModel');

class TaskController {
  #repo;

  /**
   * constructor for Repository
   * @param taskRepository{TaskRepository}
   */
  constructor(taskRepository) {
    this.#repo = taskRepository;
  }

  #getUserId = (req) => {
    const { authClaims } = req;
    if (!authClaims) {
      return { ok: false };
    }
    const { sub: userId } = authClaims;
    if (!userId) {
      return { ok: false, userId };
    }
    return { ok: true, userId };
  };
  getAll = (req, res) => {
    const { ok, userId : id} = this.#getUserId(req);
    if (!ok) {
      this.#unautorized(res);
      return;
    }
    res.json(this.#repo.dataTasks(id)).status(200);
  };

  createPost = (req, res) => {
    const { ok, userId } = this.#getUserId(req);
    if (!ok) {
      return this.#unautorized(res);
    }
    const { title, status } = req.body;
    // this.#task.push(newTask);
    const newTask = this.#repo.add(title, status, userId);
    res.json(newTask).status(201);
  };

  deletePost = (req, res) => {
    const { ok, userId } = this.#getUserId(req);
    if (!ok) {
      return this.#unautorized(res);
    }
    const { id } = req.params;
    if (id === undefined) {
      return res.status(400).json({
        status: STATUS_CODES[400],
        message: 'id is required',
      });
    }

    const { ok: success, data } = this.#repo.removeById(id, userId);

    if (!success) {
      return res.status(404).json({
        status: STATUS_CODES[404],
        message: 'Task Not Found',
      });
    }
    res.json(data).status(200);
  };

  updatePost = (req, res) => {
    const { ok, userId } = this.#getUserId(req);
    if (!ok) {
      this.#unautorized(res);
      return;
    }
    const { status } = req.body;
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        status: STATUS_CODES[400],
        message: 'id is required',
      });
    }
    const { ok: success, data } = this.#repo.updateStatus(id, status, userId);

    if (!success) {
      return res.status(404).json({
        status: STATUS_CODES[404],
        message: 'Task not found',
      });
    }

    res.status(200).json(data);
  };
  #unautorized = (res) => {
    res
      .status(401)
      .json({ status: STATUS_CODES[401], message: 'Login Required' });
  };
}

module.exports = { TaskController };
