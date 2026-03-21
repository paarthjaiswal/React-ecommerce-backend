const express = require('express');
const { addToCart, fetchCartByUser, deleteFromCart, updateCart,clearCartByUser } = require('../controller/Cart');

const router = express.Router();
//  /products is already added in base path
router.post('/', addToCart)
      .get('/:id', fetchCartByUser)
      .delete('/:id', deleteFromCart)
      .patch('/:id', updateCart)
      .delete('/clear/:userId', clearCartByUser);

exports.router = router;