const errorMiddleware = (err, req, res, next) => {
    console.log(err);  
    if (err.name === 'CastError') {
        return res.status(400).json({
            errors: [{ path: err.path, msg: `Invalid ${err.path}` }]
        });
    }
    res.status(500).json({ message: 'Something went wrong!' });
};

module.exports = errorMiddleware;