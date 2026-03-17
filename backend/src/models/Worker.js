const mongoose = require('mongoose');

const WorkerSchema = new mongoose.Schema({
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true
    },
    department: {
        type: String,
        required: [true, 'Please add a department (e.g., Sanitation, Roads)']
    },
    zone: {
        type: String,
        required: [true, 'Please add an assigned zone']
    },
    tasks_assigned: {
        type: Number,
        default: 0
    },
    tasks_completed: {
        type: Number,
        default: 0
    },
    status: {
        type: String,
        enum: ['AVAILABLE', 'ON_DUTY', 'ON_LEAVE'],
        default: 'AVAILABLE'
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Worker', WorkerSchema);
