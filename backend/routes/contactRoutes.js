const express = require('express');
const router = express.Router();
const {
  getContacts,
  getContact,
  createContact,
  deleteContact
} = require('../controllers/contactController');
const { protect } = require('../middleware/authMiddleware');

// Public route
router.post('/', createContact);

// Protected routes (Admin only)
router.get('/', protect, getContacts);
router.get('/:id', protect, getContact);
router.delete('/:id', protect, deleteContact);

module.exports = router;