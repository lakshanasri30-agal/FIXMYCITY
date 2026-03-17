const Complaint = require('../models/Complaint');
const ErrorResponse = require('../utils/errorResponse');

// @desc    Get all complaints
// @route   GET /api/complaints
// @access  Public
exports.getComplaints = async (req, res, next) => {
    try {
        let query;

        // Copy req.query
        const reqQuery = { ...req.query };

        // Fields to exclude
        const removeFields = ['select', 'sort', 'page', 'limit', 'radius', 'lat', 'lng'];

        // Loop over removeFields and delete them from reqQuery
        removeFields.forEach(param => delete reqQuery[param]);

        // Handling GeoJSON proximity if provided
        if(req.query.lat && req.query.lng && req.query.radius) {
            const radiusInRadians = req.query.radius / 6378.1; // radius in km / earth radius in km
            
            reqQuery.location = { 
                $geoWithin: { 
                    $centerSphere: [ 
                        [ req.query.lng, req.query.lat ], 
                        radiusInRadians 
                    ] 
                } 
            };
        }

        // Create query string
        let queryStr = JSON.stringify(reqQuery);

        queryStr = queryStr.replace(/\b(gt|gte|lt|lte|in)\b/g, match => `$${match}`);

        // Finding resource
        query = Complaint.find(JSON.parse(queryStr)).populate('citizen_id', 'name avatar');

        // Select Fields
        if (req.query.select) {
            const fields = req.query.select.split(',').join(' ');
            query = query.select(fields);
        }

        // Sort
        if (req.query.sort) {
            const sortBy = req.query.sort.split(',').join(' ');
            query = query.sort(sortBy);
        } else {
            query = query.sort('-createdAt');
        }

        // Pagination
        const page = parseInt(req.query.page, 10) || 1;
        const limit = parseInt(req.query.limit, 10) || 20;
        const startIndex = (page - 1) * limit;

        query = query.skip(startIndex).limit(limit);

        // Executing query
        const complaints = await query;

        res.status(200).json({
            success: true,
            count: complaints.length,
            data: complaints
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Get single complaint
// @route   GET /api/complaints/:id
// @access  Public
exports.getComplaint = async (req, res, next) => {
    try {
        const complaint = await Complaint.findById(req.params.id)
            .populate('citizen_id', 'name avatar email phone')
            .populate('assigned_to');

        if (!complaint) {
            return next(new ErrorResponse(`Complaint not found with id of ${req.params.id}`, 404));
        }

        res.status(200).json({
            success: true,
            data: complaint
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Create new complaint
// @route   POST /api/complaints
// @access  Private
exports.createComplaint = async (req, res, next) => {
    try {
        // Add user to req.body
        req.body.citizen_id = req.user.id;

        // Construct GeoJSON object
        if(req.body.lat && req.body.lng) {
             req.body.location = {
                 type: 'Point',
                 coordinates: [req.body.lng, req.body.lat],
                 address: req.body.address
             }
        }

        const complaint = await Complaint.create(req.body);

        res.status(201).json({
            success: true,
            data: complaint
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Update complaint
// @route   PUT /api/complaints/:id
// @access  Private (Worker, Admin, or owner Citizen if pending)
exports.updateComplaint = async (req, res, next) => {
    try {
        let complaint = await Complaint.findById(req.params.id);

        if (!complaint) {
            return next(new ErrorResponse(`Complaint not found with id of ${req.params.id}`, 404));
        }

        // Make sure user is complaint owner OR is admin/worker
        if (complaint.citizen_id.toString() !== req.user.id && req.user.role === 'CITIZEN') {
            return next(new ErrorResponse(`User ${req.user.id} is not authorized to update this complaint`, 401));
        }

        // If status update by worker/admin
        if(req.body.status && req.user.role === 'CITIZEN') {
             return next(new ErrorResponse(`Citizens cannot update status directly`, 403));
        }

        complaint = await Complaint.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.status(200).json({
            success: true,
            data: complaint
        });
    } catch (err) {
        next(err);
    }
};
