import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import SignIn from './Route/signin';
import Signup from './Route/signup';
import Admin from './Route/admin';
import AdminDashboard from './Route/AdminDashboard';
import FindService from './Route/FindService';
import ServiceProvider from './Route/ServiceProvider';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/FindService" element={<FindService />} />
        <Route path="/ServiceProvider" element={<ServiceProvider />} />
      </Routes>
    </Router>
  );
}

export default App;