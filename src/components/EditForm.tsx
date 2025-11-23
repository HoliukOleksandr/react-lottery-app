// src/components/EditForm.tsx
import React, { useState, useEffect } from 'react';
import type { User } from '../types';
import { Form, Button, Row, Col } from 'react-bootstrap';

interface EditFormProps {
    participant: User;
    onUpdate: (updatedData: Partial<User>) => void;
    onClose: () => void;
    allParticipants: User[];
}

export const EditForm: React.FC<EditFormProps> = ({ participant, onUpdate, onClose, allParticipants }) => {
    const [formData, setFormData] = useState({
        name: participant.name,
        email: participant.email,
        dob: participant.dob || '',
        phone: participant.phone || '',
    });
    const [errors, setErrors] = useState<Partial<typeof formData>>({});

    useEffect(() => {
        setFormData({
            name: participant.name,
            email: participant.email,
            dob: participant.dob || '',
            phone: participant.phone || '',
        });
        setErrors({});
    }, [participant]);

    const validate = (): boolean => {
        const newErrors: Partial<typeof formData> = {};
        if (!formData.name.trim()) newErrors.name = "Ім'я є обов'язковим";

        // Перевірка унікальності email (ЛР 7)
        if (allParticipants.some(p =>
            p.email.toLowerCase() === formData.email.toLowerCase() && p.id !== participant.id
        )) {
            newErrors.email = 'Учасник з таким email вже існує';
        }

        if (formData.dob && new Date(formData.dob) >= new Date()) {
            newErrors.dob = 'Дата народження має бути у минулому';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            onUpdate(formData); // Відправляємо лише оновлені поля
        }
    };

    return (
        <Form noValidate onSubmit={handleSubmit}>
            <Row className="g-3">
                <Col md={6}><Form.Group>
                    <Form.Label>Імʼя</Form.Label>
                    <Form.Control type="text" name="name" value={formData.name} onChange={handleChange} isInvalid={!!errors.name} />
                    <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
                </Form.Group></Col>
                <Col md={6}><Form.Group>
                    <Form.Label>Email</Form.Label>
                    <Form.Control type="email" name="email" value={formData.email} onChange={handleChange} isInvalid={!!errors.email} />
                    <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
                </Form.Group></Col>
                <Col md={6}><Form.Group>
                    <Form.Label>Дата народження</Form.Label>
                    <Form.Control type="date" name="dob" value={formData.dob} onChange={handleChange} isInvalid={!!errors.dob} />
                    <Form.Control.Feedback type="invalid">{errors.dob}</Form.Control.Feedback>
                </Form.Group></Col>
                <Col md={6}><Form.Group>
                    <Form.Label>Номер телефону</Form.Label>
                    <Form.Control type="tel" name="phone" value={formData.phone} onChange={handleChange} />
                </Form.Group></Col>
            </Row>
            <div className="text-end mt-4">
                <Button variant="secondary" onClick={onClose} className="me-2">Скасувати</Button>
                <Button variant="primary" type="submit">Оновити дані</Button>
            </div>
        </Form>
    );
};