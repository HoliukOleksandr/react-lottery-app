// src/pages/UserDetailPage.tsx
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { userRepository } from '../api/userRepository';
import type { User } from '../types';
import { Card, Row, Col, Image, Spinner, Alert } from 'react-bootstrap';

const UserDetailPage = () => {
    const { id } = useParams<{ id: string }>();
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (id) {
            setIsLoading(true);
            userRepository.getUserById(parseInt(id, 10))
                .then((data: User) => setUser(data))
                // --- ВИПРАВЛЕНО ТУТ ---
                .catch((error: any) => console.error("Error fetching user details:", error))
                .finally(() => setIsLoading(false));
        }
    }, [id]);

    if (isLoading) return <div className="text-center p-5"><Spinner animation="border" /></div>;
    if (!user) return <Alert variant="danger">Користувача не знайдено.</Alert>;

    return (
        <Card className="p-4 shadow-sm">
            <Row className="g-4">
                <Col md={4} className="text-center">
                    <Image src={user.avatar} alt={user.name} roundedCircle fluid thumbnail />
                </Col>
                <Col md={8}>
                    <Card.Body>
                        <Card.Title className="h1">{user.name}</Card.Title>
                        <Card.Subtitle className="mb-2 text-primary h5 text-capitalize">{user.role}</Card.Subtitle>
                        <Card.Text><a href={`mailto:${user.email}`}>{user.email}</a></Card.Text>
                        <hr />
                        <Card.Text><strong>Телефон:</strong> {user.phone || 'Не вказано'}</Card.Text>
                        <Card.Text><strong>Дата народження:</strong> {user.dob || 'Не вказано'}</Card.Text>
                    </Card.Body>
                </Col>
            </Row>
        </Card>
    );
};
export default UserDetailPage;