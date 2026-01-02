import React, { useState } from 'react';
import { Layout, Menu, Input, Tag, Avatar, Typography } from 'antd';
import {
    CalendarOutlined,
    UserOutlined,
    SettingOutlined,
    SearchOutlined,
    FilterOutlined,
    BellOutlined
} from '@ant-design/icons';
import { useLocation, Link } from 'react-router-dom';
import { useMediaQuery } from 'react-responsive';

const { Header, Sider, Content } = Layout;
const { Title } = Typography;

const MainLayout = ({ children, searchTerm, setSearchTerm }) => {
    const isMobile = useMediaQuery({ maxWidth: 768 });
    const [collapsed, setCollapsed] = useState(false);
    const location = useLocation();

    // Mobile Bottom Navigation Component
    const MobileBottomNav = () => (
        <div style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            height: 64,
            background: '#fff',
            display: 'flex',
            justifyContent: 'space-around',
            alignItems: 'center',
            borderTop: '1px solid #f0f0f0',
            zIndex: 1000,
            paddingBottom: 'env(safe-area-inset-bottom)'
        }}>
            {[
                { key: '/', icon: <CalendarOutlined />, label: 'Agenda' },
                { key: '/recordatorios', icon: <BellOutlined />, label: 'Alertas' },
                { key: '/clientes', icon: <UserOutlined />, label: 'Clientes' },
                { key: '/config', icon: <SettingOutlined />, label: 'Ajustes' },
            ].map(item => (
                <Link
                    to={item.key}
                    key={item.key}
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        color: location.pathname === item.key ? '#1890ff' : '#8c8c8c',
                        fontSize: 12,
                        textDecoration: 'none'
                    }}
                >
                    <div style={{ fontSize: 22 }}>{item.icon}</div>
                    <span>{item.label}</span>
                </Link>
            ))}
        </div>
    );

    return (
        <Layout style={{ minHeight: '100vh', background: '#f0f2f5' }}>
            {!isMobile && (
                <Sider
                    collapsible
                    collapsed={collapsed}
                    onCollapse={setCollapsed}
                    theme="light"
                    style={{
                        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                        zIndex: 10
                    }}
                    breakpoint="lg"
                    collapsedWidth="80"
                >
                    <div style={{ padding: '24px 0', textAlign: 'center' }}>
                        <div style={{
                            width: 40,
                            height: 40,
                            background: '#1890ff',
                            borderRadius: 12,
                            margin: '0 auto',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            fontWeight: 'bold',
                            fontSize: 20
                        }}>
                            C
                        </div>
                        {!collapsed && (
                            <div style={{ marginTop: 12, fontWeight: 700, fontSize: 16 }}>CARSOFT</div>
                        )}
                    </div>
                    <Menu
                        theme="light"
                        selectedKeys={[location.pathname === '/' ? '1' : location.pathname === '/clientes' ? '2' : location.pathname === '/config' ? '3' : '4']}
                        mode="inline"
                        items={[
                            {
                                key: '1',
                                icon: <CalendarOutlined />,
                                label: <Link to="/">Agenda</Link>,
                            },
                            {
                                key: '4',
                                icon: <BellOutlined />,
                                label: <Link to="/recordatorios">Recordatorios</Link>,
                            },
                            {
                                key: '2',
                                icon: <UserOutlined />,
                                label: <Link to="/clientes">Clientes</Link>,
                            },
                            {
                                key: '3',
                                icon: <SettingOutlined />,
                                label: <Link to="/config">Configuración</Link>,
                            },
                        ]}
                    />
                </Sider>
            )}
            <Layout style={{ display: 'flex', flexDirection: 'column', width: '100%', minWidth: 0 }}>
                <Header style={{
                    padding: isMobile ? '0 16px' : '0 24px',
                    background: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    minHeight: isMobile ? 64 : 80,
                    boxShadow: '0 1px 4px rgba(0,0,0,0.02)',
                    lineHeight: isMobile ? '64px' : '80px',
                    position: isMobile ? 'sticky' : 'static',
                    top: 0,
                    zIndex: 999
                }}>
                    <div style={{ flex: 1, maxWidth: 600 }}>
                        <Input
                            size={isMobile ? "middle" : "large"}
                            placeholder="Buscar..."
                            prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{
                                borderRadius: 24,
                                background: '#f5f7fa',
                                border: 'none',
                                padding: isMobile ? '4px 16px' : '12px 24px'
                            }}
                        />
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginLeft: 16 }}>
                        <Avatar size={isMobile ? "middle" : "large"} icon={<UserOutlined />} style={{ backgroundColor: '#1890ff' }} />
                    </div>
                </Header>
                <Content style={{
                    padding: isMobile ? '12px' : '24px',
                    overflowY: 'auto',
                    flex: 1,
                    paddingBottom: isMobile ? 80 : 24
                }}>
                    <div style={{
                        background: location.pathname === '/' ? 'transparent' : '#fff',
                        borderRadius: isMobile ? 16 : 24,
                        minHeight: 280,
                        width: '100%',
                        boxSizing: 'border-box'
                    }}>
                        {children}
                    </div>
                </Content>
                {isMobile && <MobileBottomNav />}
            </Layout>
        </Layout>
    );
};

export default MainLayout;
