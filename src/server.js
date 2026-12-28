const config = require('./config/config'); // neeche wale console.log k liye config se port le rhe hai
const createPool = require('./db/pool'); // to create pool instance
const createApp = require('./app'); // to create app instance
const errorHandler = require('./middlewares/errorhandler'); // app.js me errorHandler ki DI bind krne k liye
const welcomeRoute = require('./modules/assignment/welcomeRoute');
const logger = require('./middlewares/logger'); // app.js me logger ki DI bind krne k liye
const productRoutes = require('./modules/assignment/productRoutes');
const categoryRoutes = require('./modules/assignment/categoryRoutes');

const CreateUserRepo = require('./modules/auth/createUserRepo'); // to bind repo DI
const CreateUserService = require('./modules/auth/createUserService'); // to bind service DI
const CreateUserController = require('./modules/auth/createUserController'); // to bind controller DI
const CreateAuthRouter = require('./modules/auth/authRoutes'); // to bind router DI

// Dependency Injection 
const pool = createPool(config); //pool.js me config pass kr rhe hai taki pool create ho jaye
const userRepository = new CreateUserRepo(pool); // repo me pool pass kr rhe hai
const userService = new CreateUserService(userRepository); // service me repo pass kr rhe hai
const userController = new CreateUserController(userService); // controller me service pass kr rhe hai
const authRouter = CreateAuthRouter({ createUserController : userController}); // router me controller pass kr rhe hai but func DI isliye {}
const app = createApp({pool, authRouter, errorHandler,welcomeRoute,categoryRoutes,productRoutes,logger}); // app.js me pool, router aur errorHandler ki DI bind kr rhe hai

app.listen(config.port, () => {
  console.log(`Server running on http://localhost:${config.port}`);
}); 