import { RecommendationForm } from "../component/RecommendationForm";
import { RecommendationList } from "../component/RecommendationList";
import { useRecommendation } from "../hooks/userecommendation";

export const RecommendationPage = () => {
    const { recommendation, loading, error, getRecommendation } = useRecommendation();
    const handleGetRecommendation = (payload) => {
        getRecommendation(payload);
    };
    return (
        <div>
            <RecommendationForm onSubmit={handleGetRecommendation} />
            {loading && <p>Loading...</p>}
            {error && <p>Error: {error}</p>}
            {recommendation ? <RecommendationList aiRecommendation={recommendation} /> : <p>No recommendations yet.</p>}
        </div>
    );
};

export default RecommendationPage;