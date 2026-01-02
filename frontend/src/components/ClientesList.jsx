import React, { useState, useEffect } from 'react';
import { Table, Button, Input, Space, Tag, Modal, Form, message } from 'antd';
import { UserAddOutlined, SearchOutlined, EditOutlined, PhoneOutlined, MailOutlined } from '@ant-design/icons';
import axios from 'axios';
import HighlightText from './HighlightText';

const ClientesList = ({ searchTerm }) => {
    const [clientes, setClientes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingClient, setEditingClient] = useState(null);
    const [form] = Form.useForm();

    const fetchClientes = async () => {
        setLoading(true);
        try {
            const response = await axios.get('/api/clientes/');
            setClientes(response.data);
        } catch (error) {
            console.error("Error fetching clientes:", error);
            message.error("Error al cargar clientes");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchClientes();
    }, []);

    const handleAddEdit = async (values) => {
        try {
            if (editingClient) {
                await axios.put(`/api/clientes/${editingClient.id}/`, values);
                message.success("Cliente actualizado");
            } else {
                await axios.post('/api/clientes/', values);
                message.success("Cliente creado");
            }
            setIsModalOpen(false);
            form.resetFields();
            setEditingClient(null);
            fetchClientes();
        } catch (error) {
            console.error("Error saving cliente:", error.response?.data || error);
            message.error("Error al guardar cliente");
        }
    };

    const filteredData = clientes.filter(c =>
        c.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (c.email || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (c.telefono || '').includes(searchTerm)
    );

    const columns = [
        {
            title: 'Nombre',
            dataIndex: 'nombre',
            key: 'nombre',
            render: (text) => <HighlightText text={text} highlight={searchTerm} />,
            sorter: (a, b) => a.nombre.localeCompare(b.nombre),
        },
        {
            title: 'Teléfono',
            dataIndex: 'telefono',
            key: 'telefono',
            render: (text) => (
                <Space>
                    <PhoneOutlined style={{ color: '#bfbfbf' }} />
                    <HighlightText text={text || 'N/A'} highlight={searchTerm} />
                </Space>
            ),
        },
        {
            title: 'Email',
            dataIndex: 'email',
            key: 'email',
            render: (text) => (
                <Space>
                    <MailOutlined style={{ color: '#bfbfbf' }} />
                    <HighlightText text={text || 'N/A'} highlight={searchTerm} />
                </Space>
            ),
        },
        {
            title: 'Dirección',
            dataIndex: 'direccion',
            key: 'direccion',
            render: (text) => <HighlightText text={text || 'N/A'} highlight={searchTerm} />,
        },
        {
            title: 'Acciones',
            key: 'actions',
            render: (_, record) => (
                <Button
                    icon={<EditOutlined />}
                    type="text"
                    onClick={() => {
                        setEditingClient(record);
                        form.setFieldsValue(record);
                        setIsModalOpen(true);
                    }}
                >
                    Editar
                </Button>
            ),
        },
    ];

    return (
        <div style={{ background: '#fff', padding: '24px', borderRadius: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24, alignItems: 'center' }}>
                <h2 style={{ margin: 0 }}>Clientes</h2>
                <Button
                    type="primary"
                    icon={<UserAddOutlined />}
                    shape="round"
                    size="large"
                    onClick={() => {
                        setEditingClient(null);
                        form.resetFields();
                        setIsModalOpen(true);
                    }}
                >
                    Nuevo Cliente
                </Button>
            </div>

            <Table
                columns={columns}
                dataSource={filteredData}
                rowKey="id"
                loading={loading}
                pagination={{ pageSize: 10 }}
            />

            <Modal
                title={editingClient ? "Editar Cliente" : "Nuevo Cliente"}
                open={isModalOpen}
                onCancel={() => setIsModalOpen(false)}
                onOk={() => form.submit()}
                okText="Guardar"
                cancelText="Cancelar"
            >
                <Form form={form} layout="vertical" onFinish={handleAddEdit}>
                    <Form.Item name="nombre" label="Nombre Completo" rules={[{ required: true, message: 'El nombre es obligatorio' }]}>
                        <Input placeholder="Ej: Juan Pérez" />
                    </Form.Item>
                    <Form.Item name="telefono" label="Teléfono">
                        <Input placeholder="Ej: +54 9 11 ..." />
                    </Form.Item>
                    <Form.Item
                        name="email"
                        label="Email"
                        rules={[
                            { type: 'email', message: 'Por favor ingrese un email válido' },
                            { pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, message: 'El formato de email no es válido (ej: usuario@empresa.com)' }
                        ]}
                    >
                        <Input placeholder="Ej: juan@mail.com" />
                    </Form.Item>
                    <Form.Item name="direccion" label="Dirección">
                        <Input placeholder="Ej: Calle Falsa 123" />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default ClientesList;
