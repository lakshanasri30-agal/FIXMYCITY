// Simulated AI Detection Service

/**
 * Simulates analyzing an image to detect issues and severity
 * @param {Object} file - The uploaded image file
 * @returns {Object} - Detection results
 */
exports.analyzeImage = async (file) => {
    // In a real app, this would send the image to a Python microservice 
    // or an API like Google Cloud Vision / AWS Rekognition.
    
    // Simulating API delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Simple mock logic based on file name or random chance
    const categories = ['Potholes', 'Garbage', 'Streetlight', 'Water Leak', 'Fallen Tree'];
    const randomCategory = categories[Math.floor(Math.random() * categories.length)];
    const severity = Math.floor(Math.random() * 5) + 1; // 1 to 5

    // Generate mock tags based on category
    let tags = [];
    switch (randomCategory) {
        case 'Potholes':
            tags = ['#road_hazard', '#driving_risk', '#infrastructure'];
            break;
        case 'Garbage':
            tags = ['#sanitation', '#hygiene', '#waste'];
            break;
        case 'Streetlight':
            tags = ['#electrical', '#safety', '#night_vision'];
            break;
        case 'Water Leak':
            tags = ['#plumbing', '#waste_water', '#slippery'];
            break;
        case 'Fallen Tree':
            tags = ['#nature', '#blockage', '#emergency'];
            break;
        default:
            tags = ['#civic_issue'];
    }

    return {
        success: true,
        detected_category: randomCategory,
        severity_index: severity,
        ai_tags: tags,
        confidence_score: (Math.random() * (0.99 - 0.75) + 0.75).toFixed(2) // 75% to 99%
    };
};
