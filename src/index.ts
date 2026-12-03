import express from 'express';
import router from './routes/index.js';
import {logger} from './middleware/logger.js';
import { notFoundHandler, errorHandler } from './middleware/error.js';


const app = express();
const port = 3000;

app.use(express.json());
app.use(logger);
app.get('/test-error', (_req, _res) => {
  throw new Error('Test error');
});
app.get("/health", (_req, res): void => {
  res.status(200).json({
    "success": true,
    "data": { "status": "ok" },
    "error": null
  });
});
app.use(router);
app.use(notFoundHandler);
app.use(errorHandler);
app.listen(port, () => {
    console.log('Server running on port 3000');
});