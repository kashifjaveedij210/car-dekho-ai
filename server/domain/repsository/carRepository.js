import { Car } from "../../infrastructure/models/car.model.js";

export const createCarRepository=()=>{
        try {
       const findByfilters= async({budget, fuelType, safetyRating})=>{
        const query = {};
        if (budget) {
          query.price = { $lte: budget };
        }
        if (fuelType) {
          query.fuelType = fuelType;
        }
        if (safetyRating) {
          query.safetyRating = { $gte: safetyRating };
        }
        return await Car.find(query);
      };
     return {findByfilters};
    }
     catch (error) {
        console.error("Error in car repository:", error);
        throw error;
      } 
    }