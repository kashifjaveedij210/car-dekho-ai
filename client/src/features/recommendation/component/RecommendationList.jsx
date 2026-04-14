import React from 'react';
import { Card, Typography, List, Row, Col, Tag } from 'antd';
import { CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;

export const RecommendationList = ({ aiRecommendation }) => {
    if (!aiRecommendation || aiRecommendation.length === 0) {
        return <Text>No recommendations available at the moment.</Text>;
    }
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', padding: '20px' }}>
            <Title level={3}>Top Car Recommendations</Title>

            {aiRecommendation.aiRecommendation.map((car, index) => (
                <Card
                    key={index}
                    hoverable
                    title={<Title level={4} style={{ margin: 0 }}>{car.carName}</Title>}
                    extra={<Tag color="blue" style={{ fontSize: '14px', padding: '4px 8px' }}>{car.price}</Tag>}
                    style={{ width: '100%', borderRadius: '8px', overflow: 'hidden' }}
                >
                    <Paragraph style={{ fontSize: '16px', color: '#555' }}>
                        <Text strong>Why this car? </Text>
                        {car.reason}
                    </Paragraph>

                    <Row gutter={[24, 24]} style={{ marginTop: '20px' }}>
                        {/* Pros Section */}
                        <Col xs={24} sm={12}>
                            <Title level={5} type="success">Pros</Title>
                            <List
                                size="small"
                                dataSource={car.pros}
                                renderItem={(item) => (
                                    <List.Item style={{ borderBottom: 'none', padding: '4px 0' }}>
                                        <Text type="success"><CheckCircleOutlined style={{ marginRight: '8px' }} /> {item}</Text>
                                    </List.Item>
                                )}
                            />
                        </Col>

                        {/* Cons Section */}
                        <Col xs={24} sm={12}>
                            <Title level={5} type="danger">Cons</Title>
                            <List
                                size="small"
                                dataSource={car.cons}
                                renderItem={(item) => (
                                    <List.Item style={{ borderBottom: 'none', padding: '4px 0' }}>
                                        <Text type="danger"><CloseCircleOutlined style={{ marginRight: '8px' }} /> {item}</Text>
                                    </List.Item>
                                )}
                            />
                        </Col>
                    </Row>
                </Card>
            ))}
        </div>
    );
};
