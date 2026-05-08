import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardHeader, CardTitle, CardContent } from '../../../components/ui/Card.jsx';
import { Badge } from '../../../components/ui/Badge.jsx';

export const DashboardPage = () => {
  const { t } = useTranslation();
  const [currentConsumption, setCurrentConsumption] = useState(8.4);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentConsumption((prev) => +(prev + (Math.random() - 0.5) * 0.5).toFixed(1));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const stats = [
    {
      title: t('dashboard.todayConsumption'),
      value: '18.2',
      unit: t('units.kwh'),
      change: '-12%',
      trend: 'down',
    },
    {
      title: t('dashboard.monthlyConsumption'),
      value: '342',
      unit: t('units.kwh'),
      change: '-8%',
      trend: 'down',
    },
    {
      title: t('dashboard.activeDevices'),
      value: '12',
      unit: 'dispositivos',
      change: '+2',
      trend: 'up',
    },
    {
      title: 'Costo estimado',
      value: '€51.30',
      unit: 'este mes',
      change: '-€4.20',
      trend: 'down',
    },
  ];

  const alerts = [
    {
      type: 'warning',
      message: 'Consumo alto detectado en Aire Acondicionado (3.8 kWh)',
      time: 'Hace 15 min',
    },
    {
      type: 'info',
      message: 'Tarifa valle activa hasta las 08:00',
      time: 'Ahora',
    },
  ];

  const recommendations = [
    'Apaga el aire acondicionado cuando no haya nadie en casa',
    'Usa la lavadora en horario valle (00:00 - 08:00) para ahorrar €2.50',
    'El calentador de agua está consumiendo más de lo normal, verifica su configuración',
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1>{t('dashboard.title')}</h1>
        <p className="text-[#666666] dark:text-[#a3a3a3] mt-1">Monitoreo en tiempo real de tu consumo energético</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent>
              <div className="flex items-start justify-between mb-2">
                <p className="text-sm text-[#666666] dark:text-[#a3a3a3]">{stat.title}</p>
                <Badge variant={stat.trend === 'down' ? 'success' : 'info'}>
                  {stat.trend === 'down' ? '↓' : '↑'} {stat.change}
                </Badge>
              </div>
              <p className="text-3xl font-medium text-[#1a1a1a] dark:text-white mb-1">{stat.value}</p>
              <p className="text-sm text-[#666666] dark:text-[#a3a3a3]">{stat.unit}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>{t('dashboard.realTime')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-6">
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-5xl font-medium text-[#1866C1]">{currentConsumption}</span>
                <span className="text-2xl text-[#666666] dark:text-[#a3a3a3]">{t('units.kwh')}</span>
              </div>
              <p className="text-sm text-[#666666] dark:text-[#a3a3a3]">Consumo actual</p>
            </div>

            <div className="h-64 bg-[#f5f5f5] dark:bg-[#262626] border border-[#e5e5e5] dark:border-[#333333] flex items-center justify-center">
              <p className="text-[#666666] dark:text-[#a3a3a3]">Gráfico de consumo en tiempo real</p>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{t('dashboard.alerts')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {alerts.map((alert, index) => (
                <div key={index} className={`p-3 border-l-2 ${alert.type === 'warning' ? 'bg-[#fef3c7] border-[#f59e0b] dark:bg-[#78350f]' : 'bg-[#dbeafe] border-[#1866C1] dark:bg-[#1e3a8a]'}`}>
                  <p className="text-sm text-[#1a1a1a] dark:text-white mb-1">{alert.message}</p>
                  <p className="text-xs text-[#666666] dark:text-[#a3a3a3]">{alert.time}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t('dashboard.recommendations')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {recommendations.map((rec, index) => (
                <div key={index} className="flex gap-2">
                  <span className="text-[#1866C1] text-sm">•</span>
                  <p className="text-sm text-[#1a1a1a] dark:text-[#e5e5e5]">{rec}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
