import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

//infra
import { connectDB } from './infrastructure/db/mongoose.js';
import { createCarRepository } from './domain/repsository/carRepository.js';
import { createAiService } from './infrastructure/ai/aiService.js';
import { getCarRecommendation } from './application/use-cases/getCarRecommendation.js';
import { createRecommendController } from './interfaces/controllers/recommend.controller.js';
import { createRecommendationRoute } from './interfaces/routes/recommen.routes.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const startServer = async () => {
  try {
    await connectDB();

    // inject dependencies
    const carRepository = createCarRepository();
    const aiService = createAiService();

    const useCase = getCarRecommendation({ carRepository, aiService });
    const controller = createRecommendController(useCase);

    app.use('/api', createRecommendationRoute(controller));

    const port = process.env.PORT || 3000;

    app.get('/', (req, res) => {
      res.send('Car Dekho AI API is running...');
    });

    app.listen(port, () => {
      console.log(`Server is running on http://localhost:${port}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
  }
};

startServer();
