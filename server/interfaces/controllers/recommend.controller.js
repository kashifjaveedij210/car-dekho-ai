export const createRecommendController = (useCase) => {

const getRecommendation = async (req, res) => {
    try {
        const input = req.body;
        const recommendation = await useCase(input);
        res.json(recommendation);
    } catch (error) {
        console.error("Error in recommendation controller:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

return {getRecommendation};

}