import { Card } from 'antd';

export const CarCard = ({ car }) => {
    return (
        <Card 
            title={car.name} 
            hoverable 
            className="car-card"
        >
            <p>{car.description}</p>
            <p><strong>Price:</strong> ${car.price.toFixed(2)}</p>
        </Card>
    );
};
