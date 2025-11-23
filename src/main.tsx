// src/main.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext'; // <-- РОЗКОМЕНТУЙ
import App from './App.tsx';

import 'bootstrap/dist/css/bootstrap.min.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <BrowserRouter>
            <AuthProvider> {/* <-- РОЗКОМЕНТУЙ */}
                <App />
            </AuthProvider> {/* <-- РОЗКОМЕНТУЙ */}
        </BrowserRouter>
    </React.StrictMode>,
);