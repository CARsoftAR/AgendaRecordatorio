import React, { useState, useEffect } from 'react';
import { Table, Tag, Space, Button, Radio } from 'antd';
import { useMediaQuery } from 'react-responsive';
import TaskCard from './TaskCard';
import {
    ToolOutlined,
    FileTextOutlined,
    DollarOutlined,
    AppstoreOutlined
} from '@ant-design/icons';

import axios from 'axios';


import TaskDetailDrawer from './TaskDetailDrawer';
import CreateCitaDrawer from './CreateCitaDrawer';
import HighlightText from './HighlightText';
import { PlusOutlined } from '@ant-design/icons';

const AgendaList = ({ searchTerm }) => {
    const isMobile = useMediaQuery({ maxWidth: 768 });
    const [filter, setFilter] = useState('ALL');
    const [showCompleted, setShowCompleted] = useState(false); // New state to hide/show completed
    const [citas, setCitas] = useState([]);
    const [loading, setLoading] = useState(true);

    // Drawer State
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [createDrawerOpen, setCreateDrawerOpen] = useState(false);
    const [selectedCita, setSelectedCita] = useState(null);

    const fetchData = async () => {
        try {
            const response = await axios.get('/api/citas/');
            setCitas(response.data);
            setLoading(false);
        } catch (error) {
            console.error("Error connecting to API:", error);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleCitaClick = (cita) => {
        setSelectedCita(cita);
        setDrawerOpen(true);
    };

    // Filter Bubbles
    const FilterBubbles = () => (
        <div style={{ display: 'flex', gap: 8, paddingBottom: 16, overflowX: 'auto', alignItems: 'center' }}>
            <Button
                shape="round"
                type={filter === 'ALL' ? 'primary' : 'default'}
                onClick={() => setFilter('ALL')}
            >
                Todos
            </Button>
            <Button
                shape="round"
                icon={<ToolOutlined />}
                type={filter === 'REPARACION' ? 'primary' : 'default'}
                onClick={() => setFilter('REPARACION')}
            >
                Reparaciones
            </Button>
            <Button
                shape="round"
                icon={<FileTextOutlined />}
                type={filter === 'PRESUPUESTO' ? 'primary' : 'default'}
                onClick={() => setFilter('PRESUPUESTO')}
            >
                Presupuestos
            </Button>
            <Button
                shape="round"
                icon={<DollarOutlined />}
                type={filter === 'COBRANZA' ? 'primary' : 'default'}
                onClick={() => setFilter('COBRANZA')}
            >
                Cobranzas
            </Button>

            <div style={{ borderLeft: '1px solid #d9d9d9', height: 24, margin: '0 4px' }} />

            <Button
                shape="round"
                type={showCompleted ? 'primary' : 'default'}
                onClick={() => setShowCompleted(!showCompleted)}
                style={{
                    background: showCompleted ? '#52c41a' : 'transparent',
                    borderColor: showCompleted ? '#52c41a' : '#d9d9d9',
                    color: showCompleted ? '#fff' : 'rgba(0,0,0,0.85)'
                }}
            >
                {showCompleted ? 'Ocultar Listos' : 'Ver Listos'}
            </Button>
        </div>
    );

    const filteredData = citas.filter(c => {
        // Filter by completion status
        const matchesVisibility = showCompleted ? true : !c.completada;

        const matchesCategory = filter === 'ALL' || c.categoria === filter;
        const matchesSearch = c.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (c.cliente_detail?.nombre || '').toLowerCase().includes(searchTerm.toLowerCase());

        return matchesVisibility && matchesCategory && matchesSearch;
    });

    const columns = [
        { title: 'Hora', dataIndex: 'fecha_hora', render: (text) => new Date(text).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
        {
            title: 'Título',
            dataIndex: 'titulo',
            render: (text, record) => (
                <span style={{ textDecoration: record.completada ? 'line-through' : 'none', color: record.completada ? '#bfbfbf' : 'inherit' }}>
                    <HighlightText text={text} highlight={searchTerm} />
                </span>
            )
        },
        {
            title: 'Cliente',
            dataIndex: ['cliente_detail', 'nombre'],
            render: (text) => <HighlightText text={text} highlight={searchTerm} />
        },
        { title: 'Categoría', dataIndex: 'categoria', render: (tag) => <Tag color="blue">{tag}</Tag> },
        { title: 'Prioridad', dataIndex: 'prioridad', render: (p) => p === 1 ? <Tag color="red">Alta</Tag> : <Tag color="gold">Media</Tag> },
        { title: 'Estado', dataIndex: 'completada', render: (c) => c ? <Tag color="green">Listo</Tag> : <Tag>Pendiente</Tag> }
    ];

    return (
        <div>
            <FilterBubbles />

            {isMobile ? (
                <div style={{ paddingBottom: 80 }}>
                    {filteredData.map(cita => (
                        <div key={cita.id} onClick={() => handleCitaClick(cita)}>
                            <TaskCard
                                cita={cita}
                                searchTerm={searchTerm}
                                onComplete={(id) => console.log('Complete', id)}
                            />
                        </div>
                    ))}
                </div>
            ) : (
                <Table
                    dataSource={filteredData}
                    columns={columns}
                    rowKey="id"
                    pagination={{ pageSize: 8 }}
                    rowClassName={(record) => record.completada ? 'row-completed' : ''}
                    onRow={(record) => ({
                        onClick: () => handleCitaClick(record),
                        style: { cursor: 'pointer' }
                    })}
                />
            )}

            <TaskDetailDrawer
                open={drawerOpen}
                onClose={() => setDrawerOpen(false)}
                cita={selectedCita}
            />

            <CreateCitaDrawer
                open={createDrawerOpen}
                onClose={() => setCreateDrawerOpen(false)}
                onSuccess={fetchData}
            />

            {/* Floating Action Button */}
            <div style={{
                position: 'fixed',
                bottom: isMobile ? 84 : 24,
                right: 24,
                zIndex: 1000
            }}>
                <Button
                    type="primary"
                    shape="circle"
                    icon={<PlusOutlined />}
                    size="large"
                    style={{ width: 56, height: 56, boxShadow: '0 4px 12px rgba(24, 144, 255, 0.4)' }}
                    onClick={() => setCreateDrawerOpen(true)}
                />
            </div>
        </div>
    );
};

export default AgendaList;
