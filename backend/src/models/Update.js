const mongoose = require('mongoose');

const UpdateSchema = new mongoose.Schema({
    complaint_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Complaint',
        required: true
    },
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    message: {
        type: String,
        required: [true, 'Please add a message or update text'],
        trim: true,
        maxlength: [500, 'Message cannot exceed 500 characters']
    },
    image_proof: {
        type: String,
        default: null
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Update', UpdateSchema);
