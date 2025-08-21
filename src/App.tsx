import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import AdminLayout from './components/Layout/AdminLayout';
import LoginPage from './components/Auth/LoginPage';
import RegisterPage from './components/Auth/RegisterPage';
import Dashboard from './components/Dashboard/Dashboard';
import AttendanceReport from './components/Reports/AttendanceReport';
import AddEmployee from './components/EntryForm/AddEmployee';
import ManageEmployees from './components/EntryForm/ManageEmployees';

// Placeholder components for other routes
const DailyReport = () => (
  <div className="p-6">
    <h1 className="text-2xl font-bold text-gray-800">Daily Report</h1>
    <p className="text-gray-600 mt-2">Daily attendance report will be implemented here.</p>
  </div>
);

const EmployeeSummary = () => (
  <div className="p-6">
    <h1 className="text-2xl font-bold text-gray-800">Employee Summary</h1>
    <p className="text-gray-600 mt-2">Employee summary report will be implemented here.</p>
  </div>
);

const UserManagement = () => (
  <div className="p-6">
    <h1 className="text-2xl font-bold text-gray-800">User Management</h1>
    <p className="text-gray-600 mt-2">User management interface will be implemented here.</p>
  </div>
);

const LoginLogs = () => (
  <div className="p-6">
    <h1 className="text-2xl font-bold text-gray-800">Login Logs</h1>
    <p className="text-gray-600 mt-2">Login logs will be displayed here.</p>
  </div>
);

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            {/* Public routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            
            {/* Protected admin routes */}
            <Route path="/admin" element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }>
              <Route path="dashboard" element={<Dashboard />} />
              
              {/* Entry Form routes */}
              <Route path="entry-form/add-employee" element={<AddEmployee />} />
              <Route path="entry-form/manage-employees" element={<ManageEmployees />} />
              
              {/* Reports routes */}
              <Route path="reports/attendance" element={<AttendanceReport />} />
              <Route path="reports/daily" element={<DailyReport />} />
              <Route path="reports/summary" element={<EmployeeSummary />} />
              
              {/* Authentication routes */}
              <Route path="auth/users" element={<UserManagement />} />
              <Route path="auth/logs" element={<LoginLogs />} />
            </Route>
            
            {/* Default redirects */}
            <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;