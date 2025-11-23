// src/components/RegisterForm.tsx
import React, { useState } from 'react';
import type { User } from '../types';
import { userRepository } from '../api/userRepository';
import { Form, Button, Card, Row, Col, Alert } from 'react-bootstrap';

interface RegisterFormProps {
    onAddParticipant: (participant: Omit<User, 'id' | 'role'>) => Promise<void>;
}
const initialState = { name: '', email: '', password: 'password123', avatar: 'https://i.imgur.com/QkYcFmY.jpeg', dob: '', phone: '' };
type FormData = Omit<User, 'id' | 'role'>;
type FormErrors = Partial<Record<keyof FormData, string>>;

export const RegisterForm: React.FC<RegisterFormProps> = ({ onAddParticipant }) => {
    const [formData, setFormData] = useState<FormData>(initialState);
    const [errors, setErrors] = useState<FormErrors>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [globalError, setGlobalError] = useState<string | null>(null);

    const validate = async (): Promise<boolean> => {
        const newErrors: FormErrors = {};
        if (!formData.name.trim()) newErrors.name = "Ім'я є обов'язковим";

        // Валідація Email (ЛР 6)
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Неправильний формат email';
        } else {
            // Асинхронна перевірка унікальності Email (ЛР 7)
            const isAvailable = await userRepository.checkEmailAvailability(formData.email);
            if (!isAvailable) newErrors.email = 'Учасник з таким email вже існує';
        }
        // Валідація дати народження (ЛР 6)
        if (!formData.dob) newErrors.dob = 'Дата народження є обовʼязковою';
        else if (new Date(formData.dob) >= new Date()) newErrors.dob = 'Дата народження має бути у минулому';

        // Валідація телефону (ЛР 6)
        if (!formData.phone) newErrors.phone = "Телефон є обов'язковим";
        else if (!/^\+?3?8?(0\d{9})$/.test(formData.phone)) newErrors.phone = 'Неправильний формат телефону (0991234567)';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setGlobalError(null);
        setErrors({});

        if (await validate()) {
            try {
                await onAddParticipant(formData);
                setFormData(initialState); // Очищення форми
            } catch (error) {
                console.error("Failed to add participant:", error);
                setGlobalError('Не вдалося додати учасника. Спробуйте пізніше.');
            }
        }
        setIsSubmitting(false);
    };

    return (
        <Card className="p-4 shadow-sm">
            <Card.Title className="border-bottom pb-3 mb-3">Форма реєстрації</Card.Title>
            <Form noValidate onSubmit={handleSubmit}>
                {globalError && <Alert variant="danger" className="py-2">{globalError}</Alert>}
                <Row className="g-3">
                    <Col md={6}>
                        <Form.Group>
                            <Form.Label>Імʼя (ЛР 6)</Form.Label>
                            <Form.Control type="text" name="name" value={formData.name} onChange={handleChange} isInvalid={!!errors.name} />
                            <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
                        </Form.Group>
                    </Col>
                    <Col md={6}>
                        <Form.Group>
                            <Form.Label>Email (ЛР 6)</Form.Label>
                            <Form.Control type="email" name="email" value={formData.email} onChange={handleChange} isInvalid={!!errors.email} />
                            <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
                        </Form.Group>
                    </Col>
                    <Col md={6}>
                        <Form.Group>
                            <Form.Label>Дата народження (ЛР 6)</Form.Label>
                            <Form.Control type="date" name="dob" value={formData.dob} onChange={handleChange} isInvalid={!!errors.dob} />
                            <Form.Control.Feedback type="invalid">{errors.dob}</Form.Control.Feedback>
                        </Form.Group>
                    </Col>
                    <Col md={6}>
                        <Form.Group>
                            <Form.Label>Номер телефону (ЛР 6)</Form.Label>
                            <Form.Control type="tel" name="phone" value={formData.phone} onChange={handleChange} isInvalid={!!errors.phone} />
                            <Form.Control.Feedback type="invalid">{errors.phone}</Form.Control.Feedback>
                        </Form.Group>
                    </Col>
                </Row>
                <div className="text-end mt-4">
                    <Button variant="primary" type="submit" disabled={isSubmitting}>
                        {isSubmitting ? 'Збереження...' : 'Зберегти'}
                    </Button>
                </div>
            </Form>
        </Card>
    );
};