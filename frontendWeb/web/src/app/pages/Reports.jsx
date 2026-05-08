import React from 'react';
import { useTranslation } from 'react-i18next';

export const Reports = () => {
  const { t } = useTranslation();

  return (
    <div className="p-8">
      <h1 className="font-bold text-gray-900 dark:text-white">{t('reports.title')}</h1>
      <p className="text-gray-600 dark:text-gray-400 mt-2">{t('')}</p>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">Reporte de consumo mensual</div>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">Exportar y programar reportes</div>
      </div>
    </div>
  );
};
