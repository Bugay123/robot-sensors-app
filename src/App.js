import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import Settings from './components/Settings';
import { SensorProvider } from './SensorContext';
import styles from './styles/App.module.css';

function App() {
  return (
    <SensorProvider>
      <Router>
        <div className={styles.navbar}>
          <Link to="/">Dashboard</Link>
          <Link to="/settings">Settings</Link>
        </div>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </Router>
    </SensorProvider>
  );
}

export default App;
