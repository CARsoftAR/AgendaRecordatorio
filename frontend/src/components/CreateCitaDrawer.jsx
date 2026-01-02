import React, { useState, useEffect } from 'react';
import { Drawer, Form, Input, DatePicker, Select, Button, message, Divider, Space, Modal } from 'antd';
const { Option } = Select;
import { PlusOutlined, UserAddOutlined } from '@ant-design/icons';
import axios from 'axios';
import dayjs from 'dayjs';



const CreateCitaDrawer = ({ open, onClose, onSuccess }) => {
    const [loading, setLoading] = useState(false);
    const [clients, setClients] = useState([]);
    const [isClientModalOpen, setIsClientModalOpen] = useState(false);
    const [clientForm] = Form.useForm();
    const [form] = Form.useForm();

    const fetchClients = async () => {
        try {
            const response = await axios.get('/api/clientes/');
            setClients(response.data);
        } catch (error) {
            console.error("Error fetching clients:", error);
        }
    };

    useEffect(() => {
        if (open) {
            fetchClients();
        }
    }, [open]);

    const handleSubmit = async (values) => {
        setLoading(true);
        try {
            const payload = {
                ...values,
                fecha_hora: values.fecha_hora.toISOString(),
                cliente: values.cliente || null, // Ensure null if empty string
            };

            await axios.post('/api/citas/', payload);

            message.success('Cita creada exitosamente');
            form.resetFields();
            onSuccess(); // Refresh list
            onClose();
        } catch (error) {
            console.error("Error creating cita:", error);
            message.error('Error al crear la cita');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Drawer
            title="Nueva Cita"
            width={window.innerWidth > 768 ? 400 : '100%'}
            onClose={onClose}
            open={open}
            bodyStyle={{ paddingBottom: 80 }}
        >
            <Form layout="vertical" form={form} onFinish={handleSubmit} initialValues={{ prioridad: 2, categoria: 'OTROS' }}>
                <Form.Item
                    name="titulo"
                    label="Título"
                    rules={[{ required: true, message: 'Por favor ingrese el título' }]}
                >
                    <Input placeholder="Ej: Reparación de Frenos" />
                </Form.Item>

                <Form.Item
                    name="fecha_hora"
                    label="Fecha y Hora"
                    rules={[{ required: true, message: 'Seleccione fecha y hora' }]}
                >
                    <DatePicker showTime format="YYYY-MM-DD HH:mm" style={{ width: '100%' }} />
                </Form.Item>

                <Form.Item
                    name="categoria"
                    label="Categoría"
                >
                    <Select>
                        <Option value="REPARACION">Reparación</Option>
                        <Option value="PRESUPUESTO">Presupuesto</Option>
                        <Option value="COBRANZA">Cobranza</Option>
                        <Option value="MANTENIMIENTO">Mantenimiento</Option>
                        <Option value="OTROS">Otros</Option>
                    </Select>
                </Form.Item>

                <Form.Item
                    name="prioridad"
                    label="Prioridad"
                >
                    <Select>
                        <Option value={1}>Alta</Option>
                        <Option value={2}>Media</Option>
                        <Option value={3}>Baja</Option>
                    </Select>
                </Form.Item>

                <Form.Item
                    name="cliente"
                    label="Cliente"
                >
                    <Select
                        placeholder="Seleccione un cliente"
                        allowClear
                        showSearch
                        optionFilterProp="children"
                        dropdownRender={(menu) => (
                            <>
                                {menu}
                                <Divider style={{ margin: '8px 0' }} />
                                <Space style={{ padding: '0 8px 4px' }}>
                                    <Button
                                        type="text"
                                        icon={<UserAddOutlined />}
                                        onClick={() => setIsClientModalOpen(true)}
                                    >
                                        Nuevo Cliente
                                    </Button>
                                </Space>
                            </>
                        )}
                    >
                        {clients.map(client => (
                            <Option key={client.id} value={client.id}>{client.nombre}</Option>
                        ))}
                    </Select>
                </Form.Item>

                <div style={{ position: 'absolute', right: 0, bottom: 0, width: '100%', borderTop: '1px solid #e9e9e9', padding: '10px 16px', background: '#fff', textAlign: 'right', }}>
                    <Button onClick={onClose} style={{ marginRight: 8 }}>
                        Cancelar
                    </Button>
                    <Button type="primary" htmlType="submit" loading={loading} icon={<PlusOutlined />}>
                        Crear Cita
                    </Button>
                </div>
            </Form>

            {/* Quick Create Client Modal */}
            <Modal
                title="Nuevo Cliente"
                open={isClientModalOpen}
                onCancel={() => setIsClientModalOpen(false)}
                onOk={() => clientForm.submit()}
                okText="Crear Cliente"
                cancelText="Cancelar"
            >
                <Form
                    form={clientForm}
                    layout="vertical"
                    onFinish={async (values) => {
                        try {
                            const res = await axios.post('/api/clientes/', values);
                            message.success('Cliente creado');
                            await fetchClients();
                            form.setFieldsValue({ cliente: res.data.id });
                            setIsClientModalOpen(false);
                            clientForm.resetFields();
                        } catch (e) {
                            message.error('Error al crear cliente');
                        }
                    }}
                >
                    <Form.Item name="nombre" label="Nombre Completo" rules={[{ required: true }]}>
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
        </Drawer>
    );
};

export default CreateCitaDrawer;
