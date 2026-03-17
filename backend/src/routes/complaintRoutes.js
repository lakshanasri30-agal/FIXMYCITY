const express = require('express');
const {
    getComplaints,
    getComplaint,
    createComplaint,
    updateComplaint
} = require('../controllers/complaintController');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth');

router
    .route('/')
    .get(getComplaints)
    .post(protect, authorize('CITIZEN', 'ADMIN'), createComplaint);

router
    .route('/:id')
    .get(getComplaint)
    .put(protect, updateComplaint);

module.exports = router;
