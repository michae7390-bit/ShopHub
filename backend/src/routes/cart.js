const express = require('express');
const router = express.Router();

// In-memory cart storage (replace with database in production)
const carts = {};

// Get cart
router.get('/:userId', (req, res) => {
  const cart = carts[req.params.userId] || { items: [], total: 0 };
  res.json(cart);
});

// Add to cart
router.post('/:userId', (req, res) => {
  const { userId } = req.params;
  const { productId, quantity, price } = req.body;

  if (!carts[userId]) {
    carts[userId] = { items: [], total: 0 };
  }

  const existingItem = carts[userId].items.find(item => item.productId === productId);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    carts[userId].items.push({ productId, quantity, price });
  }

  carts[userId].total = carts[userId].items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  res.json(carts[userId]);
});

// Remove from cart
router.delete('/:userId/:productId', (req, res) => {
  const { userId, productId } = req.params;

  if (carts[userId]) {
    carts[userId].items = carts[userId].items.filter(
      item => item.productId !== productId
    );
    carts[userId].total = carts[userId].items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }

  res.json(carts[userId]);
});

// Clear cart
router.delete('/:userId', (req, res) => {
  delete carts[req.params.userId];
  res.json({ message: 'Cart cleared' });
});

module.exports = router;
