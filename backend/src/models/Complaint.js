const mongoose = require('mongoose');

const ComplaintSchema = new mongoose.Schema({
    citizen_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    title: {
        type: String,
        required: [true, 'Please add a title'],
        trim: true,
        maxlength: [100, 'Title cannot be more than 100 characters']
    },
    description: {
        type: String,
        required: [true, 'Please add a description'],
        maxlength: [1000, 'Description cannot exceed 1000 characters']
    },
    category: {
        type: String,
        required: [true, 'Please specify a category (e.g., Potholes, Water leak)']
    },
    location: {
        // GeoJSON Point
        type: {
            type: String,
            enum: ['Point'],
            default: 'Point'
        },
        coordinates: {
            type: [Number],
            index: '2dsphere',
            required: true
        },
        address: {
            type: String
        }
    },
    images: {
        type: [String],
        default: []
    },
    status: {
        type: String,
        enum: ['PENDING', 'ASSIGNED', 'IN_PROGRESS', 'RESOLVED', 'REJECTED'],
        default: 'PENDING'
    },
    assigned_to: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Worker',
        default: null
    },
    ai_tags: {
        type: [String],
        default: []
    },
    severity_index: {
        type: Number,
        min: 1,
        max: 5,
        default: 1
    },
    upvotes: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }]
}, {
    timestamps: true
});

module.exports = mongoose.model('Complaint', ComplaintSchema);
