import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HouseProvider } from './context/HouseContext';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Designer from './pages/Designer';
import Budget from './pages/Budget';
import Analytics from './pages/Analytics';
import Projects from './pages/Projects';
import About from './pages/About';
import NotFound from './pages/NotFound';

// Scroll to top helper on route navigation
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  return (
    <HouseProvider>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-transparent text-slate-100 transition-colors duration-300">
          {/* Main Navigation Header */}
          <Navbar />
          
          {/* Route Content Area */}
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/designer" element={<Designer />} />
              <Route path="/budget" element={<Budget />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/about" element={<About />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>

          {/* Platform Footer */}
          <Footer />
        </div>
      </Router>
    </HouseProvider>
  );
}

export default App;
