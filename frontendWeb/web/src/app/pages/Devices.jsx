import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Badge } from '../../components/ui/Badge.jsx';

export const Devices = () => {
  const { t } = useTranslation();
  const [devices, setDevices] = useState([
    {
      id: '1',
      name: 'Aire Acondicionado',
      type: 'climate',
      zone: 'Sala de estar',
      status: 'active',
      power: 1200,
      consumption: 3.6,
    },
    {
      id: '2',
      name: 'Refrigerador',
      type: 'appliance',
      zone: 'Cocina',
      status: 'active',
      power: 150,
      consumption: 1.2,
    },
    {
      id: '3',
      name: 'Calentador de agua',
      type: 'heating',
      zone: 'Baño',
      status: 'active',
      power: 2000,
      consumption: 4.8,
    },
    {
      id: '4',
      name: 'Televisor',
      type: 'entertainment',
      zone: 'Sala de estar',
      status: 'inactive',
      power: 100,
      consumption: 0,
    },
    {
      id: '5',
      name: 'Lavadora',
      type: 'appliance',
      zone: 'Lavandería',
      status: 'inactive',
      power: 500,
      consumption: 0,
    },
    {
      id: '6',
      name: 'Luces LED',
      type: 'lighting',
      zone: 'Dormitorio',
      status: 'active',
      power: 40,
      consumption: 0.3,
    },
  ]);

  const toggleDevice = (deviceId) => {
    setDevices((prev) =>
      prev.map((device) =>
        device.id === deviceId
          ? {
              ...device,
              status: device.status === 'active' ? 'inactive' : 'active',
              consumption: device.status === 'active' ? 0 : (device.power / 1000) * 3,
            }
          : device
      )
    );
  };

  const getDeviceIcon = (type) => {
    const icons = {
      climate: '',
      appliance: '',
      heating: '',
      entertainment: '',
      lighting: '',
    };
    return icons[type] || '';
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>{t('devices.title')}</h1>
          <p className="text-[#666666] dark:text-[#a3a3a3] mt-1">Gestiona y controla todos tus dispositivos IoT</p>
        </div>
        <Button variant="primary">{t('devices.addDevice')}</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {devices.map((device) => (
          <Card key={device.id}>
            <CardContent>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="text-3xl">{getDeviceIcon(device.type)}</div>
                  <div>
                    <h3 className="text-[#1a1a1a] dark:text-white">{device.name}</h3>
                    <p className="text-sm text-[#666666] dark:text-[#a3a3a3]">{device.zone}</p>
                  </div>
                </div>
                <Badge variant={device.status === 'active' ? 'success' : 'default'}>
                  {device.status === 'active' ? t('devices.active') : t('devices.inactive')}
                </Badge>
              </div>

              <div className="space-y-2 mb-4 pb-4 border-b border-[#e5e5e5] dark:border-[#333333]">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-[#666666] dark:text-[#a3a3a3]">{t('devices.power')}:</span>
                  <span className="text-[#1a1a1a] dark:text-white">{device.power} {t('units.w')}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-[#666666] dark:text-[#a3a3a3]">Consumo hoy:</span>
                  <span className="text-[#1a1a1a] dark:text-white">{device.consumption.toFixed(1)} {t('units.kwh')}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={() => toggleDevice(device.id)}
                  variant={device.status === 'active' ? 'destructive' : 'primary'}
                  className="flex-1"
                  size="sm"
                >
                  {device.status === 'active' ? t('devices.turnOff') : t('devices.turnOn')}
                </Button>
                <Button variant="outline" size="sm">
                  {t('devices.configure')}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
