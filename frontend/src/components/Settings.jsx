import React, { useState, useEffect } from 'react';
import { Card, Form, Input, Switch, Select, Button, Avatar, Divider, message, Space, Typography } from 'antd';
import { UserOutlined, BellOutlined, BgColorsOutlined, SaveOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const Settings = () => {
    const [form] = Form.useForm();

    useEffect(() => {
        // Load settings from localStorage
        const savedSettings = JSON.parse(localStorage.getItem('carsoft_settings') || '{}');
        form.setFieldsValue({
            nombre: 'Usuario Demo',
            email: 'demo@carsoft.com',
            sonidoAlarma: savedSettings.sonidoAlarma !== false,
            intervaloPosponer: savedSettings.intervaloPosponer || 5,
            tema: 'light'
        });
    }, [form]);

    const handleSave = (values) => {
        localStorage.setItem('carsoft_settings', JSON.stringify({
            sonidoAlarma: values.sonidoAlarma,
            intervaloPosponer: values.intervaloPosponer
        }));
        message.success('Configuración guardada correctamente');
        // We could trigger a global state update or event here if needed
    };

    return (
        <div style={{ padding: '24px', width: '100%', boxSizing: 'border-box' }}>
            <Title level={2} style={{ whiteSpace: 'nowrap' }}>Configuración</Title>
            <Text type="secondary" style={{ display: 'block', marginBottom: 24 }}>
                Gestiona tus preferencias de la aplicación y notificaciones.
            </Text>

            <Form
                form={form}
                layout="vertical"
                onFinish={handleSave}
                style={{ width: '100%' }}
            >
                {/* Perfil */}
                <Card
                    title={<Space><UserOutlined /> Perfil de Usuario</Space>}
                    style={{ borderRadius: 24, marginBottom: 24, boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 24, marginBottom: 24 }}>
                        <Avatar size={80} icon={<UserOutlined />} style={{ backgroundColor: '#1890ff' }} />
                        <Button shape="round">Cambiar Foto</Button>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                        <Form.Item name="nombre" label="Nombre">
                            <Input placeholder="Tu nombre" />
                        </Form.Item>
                        <Form.Item name="email" label="Email de contacto">
                            <Input placeholder="tu@email.com" />
                        </Form.Item>
                    </div>
                </Card>

                {/* Notificaciones */}
                <Card
                    title={<Space><BellOutlined /> Alertas y Sonidos</Space>}
                    style={{ borderRadius: 24, marginBottom: 24, boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}
                >
                    <Form.Item name="sonidoAlarma" label="Sonido de Alarma" valuePropName="checked">
                        <Switch checkedChildren="Activado" unCheckedChildren="Silenciado" />
                    </Form.Item>

                    <Form.Item name="intervaloPosponer" label="Intervalo de Posposición (Snooze)">
                        <Select style={{ width: 200 }}>
                            <Select.Option value={1}>1 minuto</Select.Option>
                            <Select.Option value={5}>5 minutos</Select.Option>
                            <Select.Option value={10}>10 minutos</Select.Option>
                            <Select.Option value={15}>15 minutos</Select.Option>
                        </Select>
                    </Form.Item>
                </Card>

                {/* Apariencia */}
                <Card
                    title={<Space><BgColorsOutlined /> Apariencia</Space>}
                    style={{ borderRadius: 24, marginBottom: 24, boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}
                >
                    <Form.Item name="tema" label="Tema visual">
                        <Select style={{ width: 200 }}>
                            <Select.Option value="light">Claro (Momo)</Select.Option>
                            <Select.Option value="dark" disabled>Oscuro (Próximamente)</Select.Option>
                        </Select>
                    </Form.Item>
                </Card>

                <div style={{ textAlign: 'right' }}>
                    <Button
                        type="primary"
                        htmlType="submit"
                        size="large"
                        shape="round"
                        icon={<SaveOutlined />}
                        style={{ paddingLeft: 32, paddingRight: 32 }}
                    >
                        Guardar Cambios
                    </Button>
                </div>
            </Form>
        </div>
    );
};

export default Settings;
