const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/auth');
const { createUser, deleteUser, getUsers,getUserById,updateUser} = require('../controllers/userController');

// Protected admin routes
router.post('/', authenticate, authorize(['admin']), createUser);
router.put('/:id',authenticate, authorize(['admin']),updateUser);
router.get('/', authenticate, authorize(['admin']), getUsers);            // GET all users
router.get('/:id', authenticate, getUserById); // 🔐 Token required
router.delete('/:id',authenticate, authorize(['admin']),deleteUser);

module.exports = router;