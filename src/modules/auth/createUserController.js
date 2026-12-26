const {AppError,errors} = require('../../utils/errors');

class CreateUserController {
    constructor(createUserService) {
        this.createUserService = createUserService;
    }

    handle = async (req, res) => {
    const { email, password } = req.body ?? {};

    if (typeof email !== 'string' || typeof password !== 'string' || !email || !password) {
      throw new AppError(errors.INVALID_INPUT);
    }

    const user = await this.createUserService.registerUser({ email, password });
    res.status(201).json(user);
  };
}

module.exports = CreateUserController;