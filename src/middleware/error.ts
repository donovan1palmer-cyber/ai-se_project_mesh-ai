import type { Response, Request, NextFunction } from "express";

export function errorHandler (err: Error, _req: Request, res: Response, _next: NextFunction) {
    console.error(err);
    res.status(500).json({ success: false, data: null, error: 'An error has occurred on the server' });
}

export function notFoundHandler (req: Request,res: Response) {
    res.status(404).json({ success: false, data: null, error: `Route ${req.method } ${req.originalUrl} not found`});
}