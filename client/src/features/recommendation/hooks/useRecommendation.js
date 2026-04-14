import { useState } from "react";
import { fetchRecommendation } from "../services/recommendation.api";

export const useRecommendation = () => {
    const [recommendation, setRecommendation] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const getRecommendation = async (payload) => {
        try {
            setLoading(true);
            const response = await fetchRecommendation(payload);
            setRecommendation(response);
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    };

    return { recommendation, loading, error, getRecommendation };
}
