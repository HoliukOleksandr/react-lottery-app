// src/components/ParticipantsTable.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import type { User } from '../types';
import { Table, Button } from 'react-bootstrap';

interface ParticipantsTableProps {
    participants: User[];
    onEdit: (participant: User) => void;
    onDelete: (participant: User) => void;
    // --- ОНОВЛЕНО ТУТ ---
    requestSort: (key: 'name' | 'dob') => void;
    sortConfig: { key: string; direction: string; } | null;
}

export const ParticipantsTable: React.FC<ParticipantsTableProps> = ({ participants, onEdit, onDelete, requestSort, sortConfig }) => {

    // --- ОНОВЛЕНО ТУТ ---
    const getSortIndicator = (key: 'name' | 'dob') => {
        if (!sortConfig || sortConfig.key !== key) return '⇅';
        return sortConfig.direction === 'asc' ? '↑' : '↓';
    };

    if (!participants || participants.length === 0) {
        return <p className="text-center mt-4">Список учасників порожній.</p>;
    }

    return (
        <Table striped bordered hover responsive className="shadow-sm align-middle">
            <thead className="table-light">
            <tr>
                <th onClick={() => requestSort('name')} style={{ cursor: 'pointer' }} className="user-select-none">
                    Ім’я {getSortIndicator('name')}
                </th>
                <th>Email</th>
                <th>Телефон</th>
                {/* --- ОНОВЛЕНО ТУТ (додано onClick та індикатор) --- */}
                <th onClick={() => requestSort('dob')} style={{ cursor: 'pointer' }} className="user-select-none">
                    Дата Народження {getSortIndicator('dob')}
                </th>
                <th className="text-center">Дії</th>
            </tr>
            </thead>
            <tbody>
            {participants.map((p) => (
                <tr key={p.id}>
                    <td><Link to={`/users/${p.id}`}>{p.name}</Link></td>
                    <td>{p.email}</td>
                    <td>{p.phone || 'N/A'}</td>
                    <td>{p.dob || 'N/A'}</td>
                    <td className="text-center">
                        <Button variant="link" size="sm" onClick={() => onEdit(p)} className="py-0">Редагувати</Button>
                        <Button variant="link" size="sm" className="text-danger py-0" onClick={() => onDelete(p)}>Видалити</Button>
                    </td>
                </tr>
            ))}
            </tbody>
        </Table>
    );
};