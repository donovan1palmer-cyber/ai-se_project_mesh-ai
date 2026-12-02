export function errorHandler (err, req, res, next) {
    console.error(err);
    res.status(500).json({ success: false, error: 'Something went wrong' });
}

export function notFoundHandler (req,res) {
    res.status(404).json({ success: false, error: 'Route Not Found'});
}