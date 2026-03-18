import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import weatherRouter from './routes/weather';

// .env lives at the project root (one level above backend/)
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const app = express();
const PORT = process.env.PORT ?? 3001;

app.use(cors());
app.use(express.json());

app.use('/api/weather', weatherRouter);

app.listen(PORT, () => {
  console.log(`Weather API server running on http://localhost:${PORT}`);
});

export default app;
