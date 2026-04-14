import { Select } from "antd";
import { useState } from "react";

export const RecommendationForm = ({ onSubmit }) => {
const [formData, setFormData] = useState({
    budget: '',
    brand: '',
    model: ''
});

return (
    <div>
        <h2>Get Car Recommendations</h2>
        <input type="text" placeholder="Budget" value={formData.budget} onChange={(e) => setFormData({...formData, budget: e.target.value})} />
        <input type="text" placeholder="Brand" value={formData.brand} onChange={(e) => setFormData({...formData, brand: e.target.value})} />
        <Select style={{width: '10%'}} type="text" placeholder="Safety Rating" value={formData.safetyRating} onChange={(e) => setFormData({...formData, safetyRating: e.target.value})} >
            <Option value="1">1 Star</Option>
            <Option value="2">2 Stars</Option>
            <Option value="3">3 Stars</Option>
            <Option value="4">4 Stars</Option>
            <Option value="5">5 Stars</Option>
        </Select>
        <Select placeholder="Select Fuel Type" onChange={(value) => setFormData({...formData, fuelType: value})}>
            <Option value="Petrol">Petrol</Option>
            <Option value="Diesel">Diesel</Option>
            <Option value="Electric">Electric</Option>
        </Select>
        <button onClick={() => onSubmit(formData)}>Get Recommendations</button> 
    </div>
)
}