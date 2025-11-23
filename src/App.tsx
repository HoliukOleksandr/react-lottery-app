// src/App.tsx
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import AppNavigation from './components/AppNavigation';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import LoginPage from './pages/LoginPage';
import LotteryPage from './pages/LotteryPage';
import UserDetailPage from './pages/UserDetailPage';
// Bootstrap Container
import Container from 'react-bootstrap/Container';

function App() {
    const { user } = useAuth();
    return (
        <>
            <AppNavigation />
            {/* Ми обертаємо весь контент (окрім навігації) у <Container>,
        щоб він мав гарні відступи по боках.
      */}
            <Container className="mt-4">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/lottery" element={user ? <LotteryPage /> : <Navigate to="/login" replace />} />
                    <Route path="/users/:id" element={user ? <UserDetailPage /> : <Navigate to="/login" replace />} />
                    <Route path="/login" element={user ? <Navigate to="/lottery" replace /> : <LoginPage />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </Container> {/* <-- ВИПРАВЛЕНО: Тут має бути </Container>, а не </main> */}
        </>
    );
}
export default App;