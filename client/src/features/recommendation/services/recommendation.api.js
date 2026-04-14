import axios from 'axios';

export const fetchRecommendation = async (payload) => {
    try {
    const response = await axios.post('http://localhost:3000/api/recommend', payload);
    return response.data;
    } catch (error) {
    console.error('Error fetching recommendation:', error);
    throw error;
    }
};