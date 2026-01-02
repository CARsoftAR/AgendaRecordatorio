import React, { useState, useEffect } from 'react';
import { Table as AntTable, Tag as AntTag, Button as AntButton, message as AntMessage, Space as AntSpace, Typography as AntTypography } from 'antd';
import { CheckOutlined, BellOutlined } from '@ant-design/icons';
import axios from 'axios';
import dayjs from 'dayjs';
import HighlightText from './HighlightText';

const { Title, Text } = AntTypography;

const RecordatoriosList = ({ searchTerm }) => {
    const [citas, setCitas] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        setLoading(true);
        try {
            // Filter by completada=false in backend
            const response = await axios.get('/api/citas/?completada=false');
            setCitas(response.data);
        } catch (error) {
            console.error("Error fetching pendings:", error);
            AntMessage.error('Error al cargar recordatorios');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleComplete = async (id) => {
        try {
            await axios.patch(`/api/citas/${id}/`, { completada: true });
            AntMessage.success('¡Cita terminada!');
            fetchData();
        } catch (error) {
            AntMessage.error('Error al actualizar cita');
        }
    };

    const filteredData = citas.filter(c =>
        c.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (c.cliente_detail?.nombre || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

    const columns = [
        {
            title: 'Fecha',
            dataIndex: 'fecha_hora',
            key: 'fecha_hora',
            render: (text) => dayjs(text).format('DD/MM HH:mm'),
            sorter: (a, b) => dayjs(a.fecha_hora).unix() - dayjs(b.fecha_hora).unix(),
        },
        {
            title: 'Título',
            dataIndex: 'titulo',
            key: 'titulo',
            render: (text) => <HighlightText text={text} highlight={searchTerm} />,
        },
        {
            title: 'Cliente',
            dataIndex: ['cliente_detail', 'nombre'],
            key: 'cliente',
            render: (text) => <HighlightText text={text || 'Sin cliente'} highlight={searchTerm} />,
        },
        {
            title: 'Prioridad',
            dataIndex: 'prioridad',
            key: 'prioridad',
            render: (p) => p === 1 ? <AntTag color="red">Alta</AntTag> : <AntTag color="gold">Media</AntTag>,
        },
        {
            title: 'Acción',
            key: 'action',
            render: (_, record) => (
                <AntButton
                    type="primary"
                    shape="round"
                    icon={<CheckOutlined />}
                    size="small"
                    onClick={() => handleComplete(record.id)}
                >
                    Terminar
                </AntButton>
            ),
        },
    ];

    return (
        <div style={{ background: '#fff', padding: '24px', borderRadius: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                <BellOutlined style={{ fontSize: 24, color: '#1890ff' }} />
                <h2 style={{ margin: 0 }}>Recordatorios Vigentes</h2>
            </div>

            <AntTable
                columns={columns}
                dataSource={filteredData}
                rowKey="id"
                loading={loading}
                locale={{ emptyText: 'No tienes recordatorios pendientes 🎉' }}
                pagination={{ pageSize: 10 }}
            />
        </div>
    );
};

export default RecordatoriosList;
