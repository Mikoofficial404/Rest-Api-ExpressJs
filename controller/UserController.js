const jsonwebtoken = require('jsonwebtoken');
const { STATUS_CODES } = require('node:http');
const { userRepository } = require('../model/TaskUser');
const { randomUUID } = require('node:crypto');

class UserController {
  #repo = null;
  #config;
  /**
   * constructor for Repository
   * @param repo{userRepository}
   * @param config{Config}
   */
  constructor(repo, config) {
    this.#repo = repo;
    this.#config = config;
  }

  register = (req, res) => {
    const { email, password } = req.body;
    const { ok, data, reaseon } = this.#repo.createUser(email, password);
    if (!ok) {
      return res.status(400).json({
        status: STATUS_CODES[400],
        message: reaseon,
      });
    }
    res.status(201).json(data);
  };

  login = (req, res) => {
    const { email, password } = req.body;
    const { ok, data: user } = this.#repo.FindByEmailPassword(email, password);
    if (!ok) {
      this.#unautorized(res);
      return;
    }

    const token = jsonwebtoken.sign(
      { email: user.email },
      this.#config.tokenSecret(),
      {
        subject: user.id,
        audience: 'fs-rest-api',
        issuer: 'fs-web-server',
        expiresIn: this.#config.tokenExpiresIn(),
        jwtid: randomUUID(),
      }
    );
    res.status(200).json({ type: 'Bearer', token: token });
  };
  #unautorized = (res) => {
    res
      .status(400)
      .json({ status: STATUS_CODES[400], message: 'Login Required' });
  };
}

module.exports = { UserController };
