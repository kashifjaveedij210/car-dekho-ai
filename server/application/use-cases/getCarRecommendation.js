export const getCarRecommendation = ({ carRepository, aiService }) => {
return async(input)=>{
    const car = await carRepository.findByfilters(input);
    const aiRecommendation = await aiService.getRecommendation(input);
    
    if (!aiRecommendation || aiRecommendation.length=== 0) {
        return { message: "No cars found matching the criteria.", aiRecommendation };
    }
    return { cars: car, aiRecommendation };

}

}