import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import apiRoutes from './routes';
import { notFound, errorHandler } from './middleware/errorMiddleware';

dotenv.config();

const app = express();

// Middlewares
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health Check / Root (responds immediately without DB requirement)
const health = (req: express.Request, res: express.Response) => {
  res.json({
    success: true,
    name: 'Vegas Cafe Management System API',
    version: '1.0.0',
    status: 'online',
    timestamp: new Date().toISOString(),
  });
};
app.get('/', health);
app.get('/api/health', health); // Vercel'da '/' frontendga tegishli, shuning uchun

// API Routes
app.use('/api', apiRoutes);

// Error Handling
app.use(notFound);
app.use(errorHandler);

export default app;
