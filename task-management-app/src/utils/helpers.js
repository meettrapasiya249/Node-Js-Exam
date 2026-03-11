// Format date to readable string
const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
};

// Generate random color
const generateRandomColor = () => {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
};

// Paginate results
const paginateResults = (page, limit, total) => {
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;

    const pagination = {};

    if (endIndex < total) {
        pagination.next = {
            page: page + 1,
            limit
        };
    }

    if (startIndex > 0) {
        pagination.prev = {
            page: page - 1,
            limit
        };
    }

    return pagination;
};

// Sanitize user object (remove sensitive data)
const sanitizeUser = (user) => {
    const sanitized = user.toObject();
    delete sanitized.password;
    delete sanitized.__v;
    return sanitized;
};

module.exports = {
    formatDate,
    generateRandomColor,
    paginateResults,
    sanitizeUser
};