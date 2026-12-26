# server.js has three resposibilities:
1. Initialization: createPool(config) call karke database pool create karta hai.
2. Dependency Wiring (DI): Pool → Repository → Service → Controller → Router ko connect karta hai.
3. Server Startup: app.listen() se server start karta hai.

server.js me thats why we import :
const config = require('./config/config'); // neeche wale console.log k liye config se port le rhe hai
const createPool = require('./db/pool'); // database pool create karne k liye

because pool.js sirf receipe deta h ki pool kaise banega but server.js pool banati h..