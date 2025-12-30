import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { StoreProvider } from './hooks/useStore';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { Students } from './pages/Students';
import { StudentDetail } from './pages/StudentDetail';
import { AddStudent } from './pages/AddStudent';
import { Communications } from './pages/Communications';
import { Calendar } from './pages/Calendar';
import { Settings } from './pages/Settings';
import { ParentPortal } from './pages/ParentPortal';

function AppRoutes() {
  const location = useLocation();
  const isParentPortal = location.pathname.startsWith('/parent/');
  
  if (isParentPortal) {
    return (
      <Routes>
        <Route path="/parent/:id" element={<ParentPortal />} />
      </Routes>
    );
  }
  
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/students" element={<Students />} />
        <Route path="/students/new" element={<AddStudent />} />
        <Route path="/students/:id" element={<StudentDetail />} />
        <Route path="/communications" element={<Communications />} />
        <Route path="/calendar" element={<Calendar />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </Layout>
  );
}

function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </StoreProvider>
  );
}

export default App;
