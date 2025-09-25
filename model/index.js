const model = require('./TaskModel');
const modelUser = require('./TaskUser');
module.exports = {
  ...model,
  ...modelUser,
};
