const { randomUUID } = require('node:crypto');

class Config {
  #port = 8080;
  #tokenExpiresIn = '1h';
  #tokenSecret = randomUUID();
  #logFormat =
    ':method :url :status content_length=:res[content-length] content_type=:res[content-type] - :response-time ms';

  constructor() {
    this.#port = process.env.PORT ?? this.#port;
    this.#logFormat = process.env.LOG_FORMAT ?? this.#logFormat;
    this.#tokenExpiresIn = process.env.TOKEN_EXPIRES_IN ?? this.#tokenExpiresIn;
    this.#tokenSecret = process.env.TOKEN_SECRET ?? this.#tokenSecret;
  }

  port() {
    return this.#port; // <-- tambahin return
  }

  logFormat() {
    return this.#logFormat; // <-- tambahin return
  }
  tokenExpiresIn() {
    return this.#tokenExpiresIn;
  }
  tokenSecret() {
    return this.#tokenSecret;
  }
}

module.exports = new Config();
