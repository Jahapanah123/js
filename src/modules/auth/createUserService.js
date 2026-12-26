const bcrypt = require("bcrypt");
const { AppError,errors} = require("../../utils/errors");
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


class CreateUserService {
  constructor(createUserRepo) {
    this.createUserRepo = createUserRepo;
  }

async registerUser({email, password}){
    const cleanEmail = email.trim().toLowerCase();
    
    if(!EMAIL_REGEX.test(cleanEmail)){
        throw new AppError(errors.INVALID_EMAIL);
    }
    // Validate password length

    if(password.length < 8 || password.length > 72){
        throw new AppError(errors.INVALID_PASSWORD);
    }
    
    // Hash the password
    const passwordHash = await bcrypt.hash(password, 10);

    try{

        return await this.createUserRepo.createUser(cleanEmail, passwordHash);
    } catch (err){
        //2305 is the error code for unique violation in PostgreSQL
        if(err.code === '23505'){
            throw new AppError(errors.EMAIL_EXISTS);   
        }
         throw err;
    }
}
}
module.exports = CreateUserService;