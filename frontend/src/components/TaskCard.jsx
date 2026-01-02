import React from 'react';
import { Card, Tag, Typography, Button, Space } from 'antd';
import {
    CheckCircleOutlined,
    ClockCircleOutlined,
    ToolOutlined,
    FileTextOutlined,
    DollarOutlined,
    EllipsisOutlined
} from '@ant-design/icons';
import dayjs from 'dayjs';
import HighlightText from './HighlightText';

const { Text, Title } = Typography;

const getCategoryIcon = (category) => {
    switch (category) {
        case 'REPARACION': return <ToolOutlined />;
        case 'PRESUPUESTO': return <FileTextOutlined />;
        case 'COBRANZA': return <DollarOutlined />;
        default: return <ClockCircleOutlined />;
    }
};

const getPriorityColor = (priority) => {
    switch (priority) {
        case 1: return '#ff4d4f'; // High - Red
        case 2: return '#faad14'; // Medium - Yellow
        case 3: return '#52c41a'; // Low - Green
        default: return '#1890ff';
    }
};

const TaskCard = ({ cita, searchTerm, onComplete, onDelete }) => {
    const isToday = dayjs(cita.fecha_hora).isSame(dayjs(), 'day');

    return (
        <Card
            hoverable
            style={{
                marginBottom: 16,
                borderRadius: 24,
                borderLeft: `6px solid ${getPriorityColor(cita.prioridad)}`,
                boxShadow: isToday ? '0 4px 20px rgba(24, 144, 255, 0.4)' : undefined,
                opacity: cita.completada ? 0.6 : 1,
            }}
            bodyStyle={{ padding: '16px 20px' }}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', gap: 8, marginBottom: 4 }}>
                        <Tag icon={getCategoryIcon(cita.categoria)} color="blue" style={{ borderRadius: 12 }}>
                            {cita.categoria}
                        </Tag>
                        {isToday && <Tag color="error" style={{ borderRadius: 12 }}>HOY</Tag>}
                    </div>

                    <Title level={5} style={{
                        margin: '4px 0',
                        textDecoration: cita.completada ? 'line-through' : 'none'
                    }}>
                        <HighlightText text={cita.titulo} highlight={searchTerm} />
                    </Title>

                    <Text type="secondary" style={{ display: 'block', marginBottom: 8, fontSize: 13 }}>
                        <ClockCircleOutlined style={{ marginRight: 4 }} />
                        {dayjs(cita.fecha_hora).format('DD MMM h:mm A')}
                    </Text>

                    <Text type="secondary" style={{ fontSize: 13 }}>
                        {cita.cliente_detail?.nombre || 'Cliente sin asignar'}
                    </Text>
                </div>

                <Button
                    type="text"
                    shape="circle"
                    icon={<CheckCircleOutlined style={{ color: cita.completada ? '#52c41a' : '#bfbfbf', fontSize: 24 }} />}
                    onClick={() => onComplete(cita.id)}
                />
            </div>
        </Card>
    );
};

export default TaskCard;
