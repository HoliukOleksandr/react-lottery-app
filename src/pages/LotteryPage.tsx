// src/pages/LotteryPage.tsx
import { useState, useMemo, useEffect } from 'react';
import { RegisterForm } from '../components/RegisterForm';
import { ParticipantsTable } from '../components/ParticipantsTable';
import { Winners } from '../components/Winners';
import { EditForm } from '../components/EditForm';
import { userRepository } from '../api/userRepository';
import type { User } from '../types';
import { Button, Form, Row, Col, Modal, Spinner, Alert } from 'react-bootstrap';

function LotteryPage() {
    const [participants, setParticipants] = useState<User[]>([]);
    const [winners, setWinners] = useState<User[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const [editingParticipant, setEditingParticipant] = useState<User | null>(null);
    const [deletingParticipant, setDeletingParticipant] = useState<User | null>(null);

    const [showEditModal, setShowEditModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);

    const [searchQuery, setSearchQuery] = useState('');
    const [sortConfig, setSortConfig] = useState<{ key: 'name' | 'dob'; direction: 'asc' | 'desc' } | null>(null);

    const [apiError, setApiError] = useState<string | null>(null);

    // --- Завантаження даних ---
    const fetchParticipants = async () => {
        setIsLoading(true);
        setApiError(null);
        try {
            const users = await userRepository.getAllUsers();
            const usersWithLegacyFields = users.map((u, i) => ({
                ...u,
                phone: u.phone || `099${Math.floor(1000000 + (Math.random() * i) * 9000000)}`.slice(0, 10),
                dob: u.dob || '1990-01-01',
            }));
            setParticipants(usersWithLegacyFields);
        } catch (error) {
            console.error("Failed to fetch participants:", error);
            setApiError("Не вдалося завантажити список учасників.");
        } finally {
            setIsLoading(false);
        }
    };
    useEffect(() => { fetchParticipants(); }, []);

    // --- CRUD Логіка ---
    const handleAddParticipant = async (participantData: Omit<User, 'id' | 'role'>) => {
        setApiError(null);
        try {
            const newUserApi = await userRepository.createUser(participantData);
            const newUser: User = {
                ...newUserApi,
                phone: participantData.phone || '',
                dob: participantData.dob || '',
            }
            setParticipants(prev => [...prev, newUser]);
        } catch (error) {
            console.error("Failed to add participant:", error);
            setApiError("Помилка при створенні користувача.");
            throw error;
        }
    };

    // --- ВИПРАВЛЕНО ТУТ (Оптимістичне оновлення) ---
    const handleUpdateParticipant = async (updatedData: Partial<User>) => {
        if (!editingParticipant) return;
        setApiError(null);

        const originalParticipants = [...participants]; // Зберігаємо старий стан
        const participantToUpdate = editingParticipant; // Зберігаємо ID

        // 1. ОПТИМІСТИЧНЕ ОНОВЛЕННЯ СТАНУ (негайно)
        setParticipants(prev => prev.map(p =>
            (p.id === participantToUpdate.id ?
                { ...p, ...updatedData } // Зливаємо нові дані
                : p)
        ));

        // 2. Закриваємо модалку
        setShowEditModal(false);
        setEditingParticipant(null);

        // 3. Намагаємося оновити на API у фоновому режимі
        try {
            await userRepository.updateUser(participantToUpdate.id, updatedData);
        } catch (error) {
            console.error("API failed to update, but UI is updated:", error);
            setApiError("Не вдалося оновити дані на сервері (але в UI оновлено).");
            // Відкочуємо зміни, якщо API не дозволило (опціонально, але добре для консистентності)
            // setParticipants(originalParticipants);
        }
    };

    // --- ВИПРАВЛЕНО ТУТ (Оптимістичне видалення) ---
    const handleDeleteConfirm = async () => {
        if (!deletingParticipant) return;
        setApiError(null);

        const participantIdToDelete = deletingParticipant.id;
        const originalParticipants = [...participants]; // Зберігаємо старий стан

        // 1. ОПТИМІСТИЧНЕ ОНОВЛЕННЯ СТАНУ (негайно)
        setParticipants(prev => prev.filter(p => p.id !== participantIdToDelete));
        setWinners(prev => prev.filter(w => w.id !== participantIdToDelete));

        // 2. Закриваємо модалку
        setShowDeleteModal(false);
        setDeletingParticipant(null);

        // 3. Намагаємося видалити на API у фоновому режимі
        try {
            await userRepository.deleteUser(participantIdToDelete);
        } catch (error) {
            console.error("API failed to delete, but UI is updated:", error);
            setApiError("Не вдалося видалити користувача на сервері (але з UI видалено).");
            // Відкочуємо зміни, якщо API не дозволило
            // setParticipants(originalParticipants);
        }
    };

    // --- Обробники Модалок ---
    const handleOpenEditModal = (p: User) => { setEditingParticipant(p); setShowEditModal(true); };
    const handleOpenDeleteModal = (p: User) => { setDeletingParticipant(p); setShowDeleteModal(true); };

    // --- Логіка Лотереї (ЛР 6) ---
    const handleRemoveWinner = (id: number) => {
        setWinners(prev => prev.filter(winner => winner.id !== id));
    };

    const handleNewWinner = () => {
        const availableParticipants = participants.filter(p => !winners.some(w => w.id === p.id));
        if (availableParticipants.length === 0) return;
        const randomIndex = Math.floor(Math.random() * availableParticipants.length);
        const newWinner = availableParticipants[randomIndex];
        setWinners(prev => [...prev, newWinner]);
    };

    const isNewWinnerButtonDisabled = useMemo(() => {
        const allParticipantsAreWinners = participants.length > 0 && participants.length === winners.length;
        return winners.length >= 3 || participants.length === 0 || allParticipantsAreWinners;
    }, [winners, participants]);

    // --- Сортування та Фільтрація (ЛР 7) ---
    const filteredAndSortedParticipants = useMemo(() => {
        let result = [...participants];
        if (searchQuery) {
            result = result.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
        }
        if (sortConfig) {
            result.sort((a, b) => {
                let valA, valB;
                if (sortConfig.key === 'dob') {
                    valA = a.dob ? new Date(a.dob).getTime() : 0;
                    valB = b.dob ? new Date(b.dob).getTime() : 0;
                } else {
                    valA = a.name.toLowerCase();
                    valB = b.name.toLowerCase();
                }
                if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
                if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1;
                return 0;
            });
        }
        return result;
    }, [participants, searchQuery, sortConfig]);

    const requestSort = (key: 'name' | 'dob') => {
        let direction: 'asc' | 'desc' = 'asc';
        if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') direction = 'desc';
        setSortConfig({ key, direction });
    };

    if (isLoading) {
        return <div className="text-center p-5"><Spinner animation="border" /></div>;
    }

    // --- JSX Рендер ---
    return (
        <div className="d-grid gap-4">

            {apiError && <Alert variant="danger" onClose={() => setApiError(null)} dismissible>{apiError}</Alert>}

            <Row className="align-items-start g-4">
                <Col md={5}><Winners winners={winners} onRemoveWinner={handleRemoveWinner} /></Col>
                <Col md={7} className="d-flex justify-content-center justify-content-md-end">
                    <Button variant="primary" onClick={handleNewWinner} disabled={isNewWinnerButtonDisabled} size="lg">
                        Обрати переможця
                    </Button>
                </Col>
            </Row>

            <RegisterForm onAddParticipant={handleAddParticipant} />

            <Form.Control type="text" placeholder="Пошук за іменем... (ЛР 7)" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />

            <ParticipantsTable participants={filteredAndSortedParticipants} onEdit={handleOpenEditModal} onDelete={handleOpenDeleteModal} requestSort={requestSort} sortConfig={sortConfig} />

            <Modal show={showEditModal} onHide={() => setShowEditModal(false)} size="lg" centered>
                <Modal.Header closeButton><Modal.Title>Редагувати дані</Modal.Title></Modal.Header>
                <Modal.Body>
                    {editingParticipant && <EditForm participant={editingParticipant} onUpdate={handleUpdateParticipant} onClose={() => setShowEditModal(false)} allParticipants={participants} />}
                </Modal.Body>
            </Modal>

            <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)} centered>
                <Modal.Header closeButton><Modal.Title>Підтвердження</Modal.Title></Modal.Header>
                <Modal.Body>
                    {deletingParticipant && `Ви дійсно бажаєте видалити "${deletingParticipant.name}"?`}
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>Ні</Button>
                    <Button variant="danger" onClick={handleDeleteConfirm}>Так, видалити</Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
}
export default LotteryPage;