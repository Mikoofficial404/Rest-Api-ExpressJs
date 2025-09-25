const { randomUUID } = require('node:crypto');
const { z } = require('zod');

const TASK_STATUS = ['todo', 'onProggres', 'done'];

const schemaAddTask = z
  .object({
    title: z.string().min(3),
  })
  .required();

const schemaUpdateTask = z
  .object({
    status: z.enum(TASK_STATUS),
  })
  .required();

const schemaTaskId = z.object({
  id: z.string().uuid(),
});

class TaskRepository {
  #task = [
    {
      id: randomUUID(),
      title: 'Task A',
      status: 'Todo',
      userId: randomUUID(),
    },
  ];

  dataTasks = (userId) => {
      const userTasks = this.#task.filter((task) => task.userId === userId);
      if(!userTasks){
          return {ok: false, data: null}
      }
      return {ok: true, data: userTasks}
  };

  add = (title, status, userId) => {
    const newTask = {
      id: randomUUID(),
      title: title,
      status: status,
      userId: userId,
    };
    this.#task.push(newTask);
    return newTask;
  };

  removeById = (id, userId) => {
    let target = this.#task.find(
      (task) => task.id === id && task.userId === userId
    );
    if (target === undefined) {
      return { ok: false, data: null };
    }
    this.#task = this.#task.filter((task) => task.id !== target.id);
    return { ok: true, data: target };
  };

  updateStatus = (id, status, userId) => {
    const index = this.#task.findIndex(
      (task) => task.id === id && task.userId === userId
    );
    if (index < 0) {
      return { ok: false, data: null };
    }
    this.#task[index].status = status;
    return { ok: true, data: this.#task[index] };
  };
}

module.exports = {
  TaskRepository,
  schemaAddTask,
  schemaUpdateTask,
  schemaTaskId,
};
