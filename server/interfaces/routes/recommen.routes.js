import express from 'express';

export const  createRecommendationRoute = (controller) => {
    const router = express.Router();
    router.post('/recommend', controller.getRecommendation);
    return router;
};