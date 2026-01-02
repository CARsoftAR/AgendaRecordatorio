import React, { useState } from 'react';
import { ConfigProvider } from 'antd';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { theme } from './theme';
import './index.css';
import MainLayout from './components/MainLayout';
import AgendaList from './components/AgendaList';
import ClientesList from './components/ClientesList';
import CitaAlerts from './components/CitaAlerts';
import RecordatoriosList from './components/RecordatoriosList';
import Settings from './components/Settings';

function App() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <ConfigProvider theme={theme}>
      <Router>
        <CitaAlerts />
        <MainLayout searchTerm={searchTerm} setSearchTerm={setSearchTerm}>
          <Routes>
            <Route path="/" element={<AgendaList searchTerm={searchTerm} />} />
            <Route path="/clientes" element={<ClientesList searchTerm={searchTerm} />} />
            <Route path="/recordatorios" element={<RecordatoriosList searchTerm={searchTerm} />} />
            <Route path="/config" element={<Settings />} />
          </Routes>
        </MainLayout>
      </Router>
    </ConfigProvider>
  );
}

export default App;
