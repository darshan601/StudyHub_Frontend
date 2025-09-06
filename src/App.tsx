import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import './App.css'
import { AuthProvider } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import Protected from './components/Protected';
import RoomsPage from './pages/RoomsPage';
import ChatPage from './pages/ChatPage';

export default function App() {

  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
            <Route path="/login" element={<LoginPage/>} />
            
            <Route 
              path="/rooms"
              element={<Protected><RoomsPage /></Protected>}
            />

            <Route
              path="/rooms/:id"
              element={<Protected><ChatPage /></Protected>}
            />

            <Route path="*" element={<Navigate to="/rooms" replace />} />

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

