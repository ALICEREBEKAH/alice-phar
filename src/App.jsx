import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { MedicineProvider } from './context/MedicineContext';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import Sales from './pages/Sales';
import styles from './styles/App.module.css';

function App() {
  return (
    <MedicineProvider>
      <Router>
        <div className={styles.appContainer}>
          <nav className={styles.navbar}>
            <div className={styles.navBrand}>
              <h1>💊 Pharmacy Management</h1>
            </div>
            <div className={styles.navLinks}>
              <Link to="/" className={styles.navLink}>
                Dashboard
              </Link>
              <Link to="/inventory" className={styles.navLink}>
                Inventory
              </Link>
              <Link to="/sales" className={styles.navLink}>
                Billing & Sales
              </Link>
            </div>
          </nav>

          <main className={styles.mainContent}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/inventory" element={<Inventory />} />
              <Route path="/sales" element={<Sales />} />
            </Routes>
          </main>

          <footer className={styles.footer}>
            <p>
              &copy; 2026 Pharmacy Management System. All rights reserved.
            </p>
          </footer>
        </div>
      </Router>
    </MedicineProvider>
  );
}

export default App;
