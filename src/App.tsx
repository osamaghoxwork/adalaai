import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { MainLayout } from './components/layout/MainLayout';
import { Login } from './pages/Login';
import { Home } from './pages/Home';
import { CvEvaluation } from './pages/CvEvaluation';
import { Anonymization } from './pages/Anonymization';
import { Audit } from './pages/Audit';
import { AuditResults } from './pages/AuditResults';
import { Success } from './pages/Success';
import { Settings } from './pages/Settings';
import { About } from './pages/About';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" />;
  return <>{children}</>;
};

const PublicRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuth();
  if (isAuthenticated) return <Navigate to="/" />;
  return <>{children}</>;
};

function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
            <Route path="/" element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
              <Route index element={<Home />} />
              <Route path="cv-evaluation" element={<CvEvaluation />} />
              <Route path="anonymization" element={<Anonymization />} />
              <Route path="audit" element={<Audit />} />
              <Route path="audit/results" element={<AuditResults />} />
              <Route path="about" element={<About />} />
              <Route path="success" element={<Success />} />
              <Route path="settings" element={<Settings />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </LanguageProvider>
    </AuthProvider>
  );
}

export default App;

