import React, { useState, useEffect, useRef } from 'react';
import { notification, Button, message, Space } from 'antd';
import { BellOutlined } from '@ant-design/icons';
import axios from 'axios';
import dayjs from 'dayjs';

const ALARM_SOUND_URL = 'https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3';

const CitaAlerts = () => {
    const [notifiedAt, setNotifiedAt] = useState({}); // Keep track of last notification time per ID
    const audioRef = useRef(new Audio(ALARM_SOUND_URL));

    const checkCitas = async () => {
        try {
            const response = await axios.get('/api/citas/?completada=false');
            const now = dayjs();

            const savedSettings = JSON.parse(localStorage.getItem('carsoft_settings') || '{}');
            const snoozeInterval = savedSettings.intervaloPosponer || 5;

            response.data.forEach(cita => {
                const citaTime = dayjs(cita.fecha_hora);

                // Trigger if it's time or has already passed
                if (citaTime.isBefore(now.add(1, 'minute'))) {
                    const lastAlert = notifiedAt[cita.id];

                    // Alert if never notified OR if X minutes have passed since last alert
                    if (!lastAlert || now.diff(dayjs(lastAlert), 'minute') >= snoozeInterval) {
                        triggerAlarm(cita, snoozeInterval);
                    }
                }
            });
        } catch (error) {
            console.error("Error checking for alarms:", error);
        }
    };

    const handleComplete = async (id, notificationKey) => {
        try {
            await axios.patch(`/api/citas/${id}/`, { completada: true });
            message.success('Cita completada');
            notification.destroy(notificationKey);
            // We don't need to manually clear notifiedAt since it will be filtered out by completada=false
        } catch (error) {
            console.error("Error completing cita:", error);
            message.error('Error al completar la cita');
        }
    };

    const triggerAlarm = (cita, snoozeInterval) => {
        const key = `alarm-${cita.id}`;

        // Play Sound only if enabled
        const savedSettings = JSON.parse(localStorage.getItem('carsoft_settings') || '{}');
        if (savedSettings.sonidoAlarma !== false) {
            audioRef.current.play().catch(e => console.log("Audio play failed (user interaction needed):", e));
        }

        // Show Notification
        notification.open({
            key,
            message: '🚨 ¡Recordatorio de Cita!',
            description: (
                <div>
                    <p><strong>{cita.titulo}</strong></p>
                    <p>Cliente: {cita.cliente_detail?.nombre || 'N/A'}</p>
                    <p>Hora: {dayjs(cita.fecha_hora).format('HH:mm')}</p>
                    <p style={{ fontSize: '12px', color: '#8c8c8c', marginTop: '8px' }}>
                        Se volverá a notificar en {snoozeInterval} {snoozeInterval === 1 ? 'minuto' : 'minutos'} si no se marca como terminada.
                    </p>
                </div>
            ),
            btn: (
                <Space>
                    <Button type="link" size="small" onClick={() => notification.destroy(key)}>
                        Posponer
                    </Button>
                    <Button type="primary" size="small" onClick={() => handleComplete(cita.id, key)}>
                        Ok (Terminado)
                    </Button>
                </Space>
            ),
            icon: <BellOutlined style={{ color: '#ff4d4f' }} />,
            duration: 0, // Stay open until closed
            placement: 'topRight',
            style: {
                borderRadius: '16px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
            }
        });

        // Update last notified time
        setNotifiedAt(prev => ({ ...prev, [cita.id]: dayjs().toISOString() }));
    };

    useEffect(() => {
        // Check every 30 seconds
        const interval = setInterval(checkCitas, 30000);
        checkCitas(); // Initial check

        // Request Browser Notification Permission
        if ("Notification" in window) {
            Notification.requestPermission();
        }

        return () => clearInterval(interval);
    }, [notifiedAt]);

    return null; // Invisible component
};

export default CitaAlerts;
