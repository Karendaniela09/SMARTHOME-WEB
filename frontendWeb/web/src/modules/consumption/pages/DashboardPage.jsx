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
      value: 'COP51.30',
      unit: 'este mes',
      change: '-COP4.20',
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
    'Usa la lavadora en horario valle (00:00 - 08:00) para ahorrar COP2.50',
    'El calentador de agua está consumiendo más de lo normal, verifica su configuración',
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#1a1a1a] dark:text-white">{t('dashboard.title')}</h1>
        <p className="text-[#666666] dark:text-[#a3a3a3] mt-1 text-sm">Monitoreo en tiempo real de tu consumo energético</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index} className="rounded-2xl border border-gray-100/80 dark:border-gray-800/60 shadow-[0_4px_12px_rgba(0,0,0,0.01)] bg-white dark:bg-[#151824]">
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-2">
                <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">{stat.title}</p>
                <Badge variant={stat.trend === 'down' ? 'success' : 'info'} className="rounded-lg font-bold px-2 py-0.5 text-xs">
                  {stat.trend === 'down' ? '↓' : '↑'} {stat.change}
                </Badge>
              </div>
              <p className="text-3xl font-bold text-[#1a1a1a] dark:text-white mb-1 tracking-tight">{stat.value}</p>
              <p className="text-xs font-medium text-[#666666] dark:text-[#a3a3a3]">{stat.unit}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 rounded-2xl border border-gray-100/80 dark:border-gray-800/60 shadow-[0_4px_12px_rgba(0,0,0,0.01)] bg-white dark:bg-[#151824]">
          <CardHeader className="px-5 pt-5 pb-0">
            <CardTitle className="text-base font-bold text-[#1a1a1a] dark:text-white">{t('dashboard.realTime')}</CardTitle>
          </CardHeader>
          <CardContent className="p-5">
            <div className="mb-6">
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-5xl font-bold text-[#1866C1] tracking-tight">{currentConsumption}</span>
                <span className="text-xl font-semibold text-[#666666] dark:text-[#a3a3a3]">{t('units.kwh')}</span>
              </div>
              <p className="text-xs font-medium text-[#666666] dark:text-[#a3a3a3]">Consumo actual</p>
            </div>

            {/* GRÁFICO ADAPTADO EXACTAMENTE A TU IMAGEN DE REFERENCIA */}
            <div className="h-64 flex flex-col justify-between relative overflow-hidden">
              <div className="w-full h-48 relative">
                
                {/* Líneas de cuadrícula horizontales de fondo */}
                <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-40">
                  <div className="border-b border-gray-100 dark:border-gray-800 w-full"></div>
                  <div className="border-b border-gray-100 dark:border-gray-800 w-full"></div>
                  <div className="border-b border-gray-100 dark:border-gray-800 w-full"></div>
                  <div className="border-b border-gray-100 dark:border-gray-800 w-full"></div>
                </div>
                
                {/* Área del gráfico */}
                <div className="w-full h-full absolute inset-0 z-10">
                  <svg viewBox="0 0 500 150" className="w-full h-full overflow-visible" preserveAspectRatio="none">
                    {/* Curva suave y limpia */}
                    <path
                      d="M 0 140 Q 70 110, 130 130 T 250 80 T 380 120 T 500 90"
                      fill="none"
                      stroke="#1866C1"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

              </div>

              {/* Eje X con las horas tal como figuran en tu captura */}
              <div className="flex justify-between items-center text-[11px] font-medium text-gray-400 dark:text-gray-500 pt-3 border-t border-gray-100 dark:border-gray-800/80 px-1">
                <span>0:00</span>
                <span>4:00</span>
                <span>8:00</span>
                <span>12:00</span>
                <span>16:00</span>
                <span>20:00</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card className="rounded-2xl border border-gray-100/80 dark:border-gray-800/60 shadow-[0_4px_12px_rgba(0,0,0,0.01)] bg-white dark:bg-[#151824]">
            <CardHeader className="px-5 pt-5 pb-2">
              <CardTitle className="text-base font-bold text-[#1a1a1a] dark:text-white">{t('dashboard.alerts')}</CardTitle>
            </CardHeader>
            <CardContent className="px-5 pb-5 pt-0 space-y-3">
              {alerts.map((alert, index) => (
                <div 
                  key={index} 
                  className={`p-4 rounded-xl transition-all border ${
                    alert.type === 'warning' 
                      ? 'bg-[#fef3c7] border-[#fde68a]/60 dark:bg-[#78350f]/30 dark:border-[#78350f]/50' 
                      : 'bg-[#dbeafe] border-[#bfdbfe]/60 dark:bg-[#1e3a8a]/30 dark:border-[#1e3a8a]/50'
                  }`}
                >
                  <p className="text-xs font-semibold text-[#1a1a1a] dark:text-white leading-normal mb-1">{alert.message}</p>
                  <p className="text-[11px] font-medium text-[#666666] dark:text-gray-400">{alert.time}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="rounded-2xl border border-gray-100/80 dark:border-gray-800/60 shadow-[0_4px_12px_rgba(0,0,0,0.01)] bg-white dark:bg-[#151824]">
            <CardHeader className="px-5 pt-5 pb-2">
              <CardTitle className="text-base font-bold text-[#1a1a1a] dark:text-white">{t('dashboard.recommendations')}</CardTitle>
            </CardHeader>
            <CardContent className="px-5 pb-5 pt-0 space-y-3">
              {recommendations.map((rec, index) => (
                <div key={index} className="flex gap-2.5 items-start">
                  <span className="text-[#1866C1] text-sm leading-none mt-0.5">•</span>
                  <p className="text-xs font-medium text-[#1a1a1a] dark:text-[#e5e5e5] leading-normal">{rec}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
