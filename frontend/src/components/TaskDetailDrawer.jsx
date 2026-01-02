import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Drawer, Typography, Checkbox, List, Input, Button, Divider, Tag } from 'antd';
import {
    CheckSquareOutlined,
    PlusOutlined,
    ClockCircleOutlined,
    UserOutlined,
    EnvironmentOutlined
} from '@ant-design/icons';
import dayjs from 'dayjs';

const { Title, Text, Paragraph } = Typography;

const TaskDetailDrawer = ({ open, onClose, cita }) => {
    const [checklist, setChecklist] = useState([]);
    const [isJsonNote, setIsJsonNote] = useState(false);
    const [newItem, setNewItem] = useState('');

    useEffect(() => {
        if (cita && cita.nota) {
            try {
                // Try parsing note as JSON Checklist
                const parsed = JSON.parse(cita.nota);
                if (Array.isArray(parsed)) {
                    setChecklist(parsed);
                    setIsJsonNote(true);
                } else {
                    setIsJsonNote(false);
                }
            } catch (e) {
                // Not JSON, just plain text
                setIsJsonNote(false);
            }
        } else {
            setChecklist([]);
            setIsJsonNote(false);
        }
    }, [cita]);

    const saveChecklist = async (newChecklist) => {
        try {
            await axios.patch(`http://localhost:8000/api/citas/${cita.id}/`, {
                nota: JSON.stringify(newChecklist)
            });
        } catch (error) {
            console.error("Error saving checklist:", error);
        }
    };

    const handleToggleItem = (index) => {
        const newChecklist = [...checklist];
        newChecklist[index].checked = !newChecklist[index].checked;
        setChecklist(newChecklist);
        saveChecklist(newChecklist);
    };

    const handleAddItem = () => {
        if (!newItem.trim()) return;
        const newChecklist = [...checklist, { text: newItem, checked: false }];
        setChecklist(newChecklist);
        setNewItem('');
        setIsJsonNote(true);
        saveChecklist(newChecklist);
    };

    if (!cita) return null;

    return (
        <Drawer
            title={
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Tag color="blue">{cita.categoria}</Tag>
                    {cita.titulo}
                </div>
            }
            placement="right"
            onClose={onClose}
            open={open}
            width={window.innerWidth > 768 ? 500 : '100%'}
        >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                {/* Meta Info */}
                <div style={{ display: 'flex', gap: 16, color: '#666' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                        <ClockCircleOutlined /> {dayjs(cita.fecha_hora).format('DD MMM HH:mm')}
                    </div>
                    {cita.prioridad === 1 && <Tag color="red">Alta Prioridad</Tag>}
                </div>

                {/* Cliente Info */}
                <div style={{ padding: 16, background: '#f5f7fa', borderRadius: 12 }}>
                    <Text type="secondary" style={{ fontSize: 12 }}>CLIENTE</Text>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
                        <UserOutlined />
                        <Text strong>{cita.cliente_detail?.nombre || 'Sin cliente'}</Text>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
                        <EnvironmentOutlined />
                        <Text>{cita.direccion || 'Sin dirección'}</Text>
                    </div>
                </div>

                {/* Checklist / Note Section */}
                <div>
                    <Title level={5} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <CheckSquareOutlined /> Checklist / Notas
                    </Title>
                    <Divider style={{ margin: '12px 0' }} />

                    {isJsonNote ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                            {checklist.map((item, index) => (
                                <div key={index} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                    <Checkbox
                                        checked={item.checked}
                                        onChange={() => handleToggleItem(index)}
                                    />
                                    <Text delete={item.checked} style={{ color: item.checked ? '#bfbfbf' : 'inherit' }}>
                                        {item.text}
                                    </Text>
                                </div>
                            ))}
                            <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                                <Input
                                    placeholder="Agregar item..."
                                    value={newItem}
                                    onChange={(e) => setNewItem(e.target.value)}
                                    onPressEnter={handleAddItem}
                                />
                                <Button icon={<PlusOutlined />} onClick={handleAddItem} />
                            </div>
                        </div>
                    ) : (
                        <div>
                            <Paragraph>{cita.nota}</Paragraph>
                            <Button type="dashed" block onClick={() => { setIsJsonNote(true); setChecklist([]); }}>
                                Convertir a Checklist
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </Drawer>
    );
};

export default TaskDetailDrawer;
