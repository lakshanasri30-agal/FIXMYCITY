import axios from 'axios';

const API_URL = 'http://localhost:5000/api/complaints';

// Get all complaints for current citizen
export const getMyComplaints = async () => {
    const res = await axios.get(API_URL);
    // Since we don't have a dedicated "my complaints" endpoint in backend,
    // we fetch all and filter by citizen_id (Note: In a real app we'd pass ?citizen_id=xyz to backend)
    // For now we just return the raw data and let the frontend filter, 
    // OR we can make a backend route `/api/complaints/my` if needed.
    // Let's assume the backend GET /api/complaints returns everything right now.
    return res.data;
};

// Create new complaint
export const createComplaint = async (complaintData) => {
    const config = {
        headers: {
            'Content-Type': 'application/json'
        }
    };
    const res = await axios.post(API_URL, complaintData, config);
    return res.data;
};

// Upload an image and get URL
export const uploadImage = async (file) => {
    // We didn't build a dedicated upload route yet in backend `/api/upload`
    // So we will just simulate the image upload for Phase 7
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                url: URL.createObjectURL(file), // Fake local url
                tags: ['#simulated', '#pothole', '#damage'],
                severity: 3,
                category: 'Street/Roads'
            });
        }, 1500);
    });
};

export const upvoteComplaint = async (id) => {
    const res = await axios.post(`${API_URL}/${id}/upvote`);
    return res.data;
};
