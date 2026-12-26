class AppError extends Error {
  constructor({ message, statusCode }) {
    super(message);
    this.statusCode = statusCode;
  }
}

const errors = {
  INVALID_INPUT: { message: 'email and password are required', statusCode: 400 },
  INVALID_EMAIL: { message: 'Invalid email', statusCode: 400 },
  INVALID_PASSWORD: { message: 'Password must be 8 to 72 characters', statusCode: 400 },
  EMAIL_EXISTS: { message: 'Email already exists', statusCode: 409 },
};

module.exports = { AppError, errors };