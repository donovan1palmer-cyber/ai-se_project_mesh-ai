export function errorHandler (err, req, res, next) {
    console.error(err);
    res.status(500).json({ success: false, data: null, error: 'An error has occurred on the server' });
}

export function notFoundHandler (req,res) {
    res.status(404).json({ success: false, data: null, error: `Route ${req.method } ${req.originalUrl} not found`});
}