// src/App.tsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Projects } from './pages/Projects';
import { ProjectDetail } from './pages/ProjectDetail';
import { ApartmentSearch } from './pages/ApartmentSearch';
import { ApartmentDetail } from './pages/ApartmentDetail';
import { CustomerArea } from './pages/CustomerArea';
import { CustomerLogin } from './pages/CustomerLogin';
import { AdminLogin } from './pages/AdminLogin';
import { AdminDashboard } from './pages/AdminDashboard';
import './App.css';
import { AboutDeveloper } from './pages/AboutDeveloper';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main style={{ minHeight: '80vh' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:id" element={<ProjectDetail />} />
            <Route path="/search" element={<ApartmentSearch />} />
            <Route path="/apartments/:id" element={<ApartmentDetail />} />
            <Route path="/customer/login" element={<CustomerLogin />} />
            <Route path="/customer/*" element={<CustomerArea />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/*" element={<AdminDashboard />} />
            <Route path="/about-developer" element={<AboutDeveloper />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;