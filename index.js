const express = require('express');
const server = express()
const mongoose = require('mongoose')
const cors = require('cors');
require('dotenv').config();
const productsRouter = require('./routes/Product');
const categoriesRouter = require('./routes/Categories');
const brandsRouter = require('./routes/Brands');
const usersRouter = require('./routes/User');
const authRouter = require('./routes/Auth');
const cartRouter = require('./routes/Cart');
const ordersRouter = require('./routes/Order');


// server.use(cors({
//     exposedHeaders:['X-Total-Count']
// }))
server.use(express.json());
server.use(cors({
    exposedHeaders: ['X-Total-Count'] 
}));
server.use('/products', productsRouter.router);
server.use('/categories', categoriesRouter.router)
server.use('/brands', brandsRouter.router)
server.use('/users', usersRouter.router)
server.use('/auth', authRouter.router)
server.use('/cart', cartRouter.router)
server.use('/orders', ordersRouter.router)

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ Successfully connected to MongoDB!"))
  .catch((err) => console.error("❌ Database connection failed:", err));



server.get('/',(rwq,res)=>{
    res.json({status : 'lol'})
})

server.listen(8080,()=> {
    console.log("server staterd at port 8080")
})
