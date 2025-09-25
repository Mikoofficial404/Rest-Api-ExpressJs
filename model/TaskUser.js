const { z } = require('zod');
const { randomUUID } = require('node:crypto');
const bcrypt = require('bcrypt'); // langsung

const schemaUser = z
  .object({
    email: z.string().email(),
    password: z.string().min(4).max(64),
  })
  .required();

class UserRepository {
  #user = [];
  #saltRound = 10;

  FindByEmailPassword = (email, password) => {
    email = email.toLowerCase();
    const usr = this.#user.find((u) => {
      return u.email === email;
    });
    if (!usr) {
      return { ok: false, data: null };
    }
    const matched = bcrypt.compareSync(password, usr.password);
    if (!matched) {
      return { ok: false, data: null };
    }

    return { ok: true, data: { id: usr.id, email: usr.email } };
  };
  createUser = (email, password) => {
    email = email.toLowerCase();
    const emailToken = this.#user.some((u) => u.email === email);
    const passwordToken = this.#user.some((u) => u.password === password);
    if (emailToken) {
      return { ok: true, reaseon: 'Email Already Taken' };
    }
    if (passwordToken) {
      return { ok: true, reaseon: 'Password Already Taken' };
    }

    const salt = bcrypt.genSaltSync(this.#saltRound);
    const hash = bcrypt.hashSync(password, salt);
    const userId = randomUUID();
    this.#user.push({
      id: userId,
      email,
      password: hash,
    });
    return { ok: true, data: { id: userId } };
  };
}

module.exports = {
  UserRepository,
  schemaUser,
};
