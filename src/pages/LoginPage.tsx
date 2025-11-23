// src/pages/LoginPage.tsx
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Form, Button, Card, Alert, Container, Spinner } from 'react-bootstrap';

function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const { login } = useAuth();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setIsLoading(true);
        try {
            await login({ email, password });
            // Навігація відбудеться автоматично через App.tsx
        } catch (err) {
            console.error(err);
            setError('Не вдалося увійти. Перевірте email та пароль.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Container className="mt-5" style={{ maxWidth: '500px' }}>
            <Card className="p-4 shadow">
                <Card.Title className="text-center h2 mb-4">Вхід</Card.Title>
                <Form onSubmit={handleLogin}>
                    <Form.Group className="mb-3" controlId="formBasicEmail">
                        <Form.Label>Email</Form.Label>
                        <Form.Control type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    </Form.Group>
                    <Form.Group className="mb-3" controlId="formBasicPassword">
                        <Form.Label>Пароль</Form.Label>
                        <Form.Control type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                    </Form.Group>
                    {error && <Alert variant="danger" className="py-2">{error}</Alert>}
                    <div className="d-grid">
                        <Button variant="primary" type="submit" disabled={isLoading}>
                            {isLoading ? (
                                <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" />
                            ) : (
                                'Увійти'
                            )}
                        </Button>
                    </div>
                </Form>
            </Card>
        </Container>
    );
}
export default LoginPage;