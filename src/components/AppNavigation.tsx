// src/components/AppNavigation.tsx
import { NavLink as RouterNavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Navbar, Nav, Button, Container } from 'react-bootstrap';

function AppNavigation() {
    const { user, logout } = useAuth();
    return (
        <Navbar bg="white" expand="lg" className="shadow-sm mb-4">
            <Container>
                {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                <Navbar.Brand as={RouterNavLink as any} to="/">ЛР 8</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                        <Nav.Link as={RouterNavLink as any} to="/">Головна</Nav.Link>
                        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                        <Nav.Link as={RouterNavLink as any} to="/about">Про нас</Nav.Link>
                        {user && (
                            // eslint-disable-next-line @typescript-eslint/no-explicit-any
                            <Nav.Link as={RouterNavLink as any} to="/lottery">Лотерея</Nav.Link>
                        )}
                    </Nav>
                    <Nav>
                        {user ? (
                            <>
                                <Navbar.Text className="me-3">Вітаємо, {user.name}!</Navbar.Text>
                                <Button variant="danger" size="sm" onClick={logout}>Вийти</Button>
                            </>
                        ) : (
                            // eslint-disable-next-line @typescript-eslint/no-explicit-any
                            <Button as={RouterNavLink as any} to="/login" variant="primary" size="sm">Увійти</Button>
                        )}
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}
export default AppNavigation;