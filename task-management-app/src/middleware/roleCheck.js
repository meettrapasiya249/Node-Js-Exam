const authorize = (...roles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: 'Not authorized'
            });
        }

        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: `User role ${req.user.role} is not authorized to access this route`
            });
        }

        next();
    };
};

// Check if user owns the resource or is admin
const checkResourceOwnership = (resourceModel) => {
    return async (req, res, next) => {
        try {
            const resourceId = req.params.id;
            const resource = await resourceModel.findById(resourceId);

            if (!resource) {
                return res.status(404).json({
                    success: false,
                    message: 'Resource not found'
                });
            }

            // Allow if user is admin or owns the resource
            if (req.user.role === 'admin' || resource.user.toString() === req.user.id) {
                req.resource = resource;
                return next();
            }

            return res.status(403).json({
                success: false,
                message: 'Not authorized to access this resource'
            });
        } catch (error) {
            next(error);
        }
    };
};

module.exports = { authorize, checkResourceOwnership };