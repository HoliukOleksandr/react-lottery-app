import React from 'react';
import type { User } from '../types';
import { Card, ListGroup, Button } from 'react-bootstrap';

interface WinnersProps { winners: User[]; onRemoveWinner: (id: number) => void; }
export const Winners: React.FC<WinnersProps> = ({ winners, onRemoveWinner }) => (
    <Card className="shadow-sm" style={{ minWidth: '250px' }}>
        <Card.Body>
            <Card.Title>Переможці (ЛР 6)</Card.Title>
            {winners.length > 0 ? (
                <ListGroup variant="flush">
                    {winners.map(w => (
                        <ListGroup.Item key={w.id} className="d-flex justify-content-between align-items-center">
                            {w.name}
                            <Button variant="link" size="sm" className="text-danger" onClick={() => onRemoveWinner(w.id)}>&times;</Button>
                        </ListGroup.Item>
                    ))}
                </ListGroup>
            ) : (
                <Card.Text className="text-muted">Ще немає переможців.</Card.Text>
            )}
        </Card.Body>
    </Card>
);