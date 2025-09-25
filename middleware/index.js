const { z } = require('zod');
const jsonwebtoken = require('jsonwebtoken');
function withValidator(schema, isParams = false) {
  return (req, res, next) => {
    try {
      if (isParams) {
        schema.parse(req.params);
      } else {
        schema.parse(req.body);
      }
      next();
    } catch (e) {
      if (e instanceof z.ZodError) {
        const issues = e.errors.map((issue) => ({
          path: issue.path,
          message: issue.message,
        }));
        res.status(400).json({ code: 'Validation Error', issues });
      } else {
        next(e);
      }
    }
  };
}

function withAuth(secret) {
  return (req, res, next) => {
    try {
      const authorization = req.headers['authorization'];
      console.log('Authorization header:', authorization);
      
      if (!authorization) {
        return res.status(401).json({ message: 'Authorization is Required' });
      }
      
      const parts = authorization.split(' ');
      console.log('Authorization parts:', parts);
      
      if (parts.length < 2 || parts[0] !== 'Bearer') {
        return res.status(401).json({ message: 'Bearer Token malformed' });
      }
      
      const token = parts[1];
      console.log('Token to verify:', token);
      
      const payload = jsonwebtoken.verify(token, secret, {
        audience: 'fs-rest-api',
        issuer: 'fs-web-server',
      });
      console.log('Token verified successfully:', payload);
      req.authClaims = payload;
      next();
    } catch (e) {
      console.error('JWT verification error:', e.message);
      if (
        e instanceof jsonwebtoken.JsonWebTokenError ||
        e instanceof jsonwebtoken.TokenExpiredError
      ) {
        return res.status(401).json({ message: 'Bearer Token malformed' });
      }
      next(e);
    }
  };
}

module.exports = { withValidator, withAuth };
