import React from 'react';
import { Activity, Search, Filter } from 'lucide-react';

interface StatusBarProps {
  sourceCount: number;
  activeFilter: string;
}

export const StatusBar: React.FC<StatusBarProps> = ({ sourceCount, activeFilter }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 text-sm font-medium text-slate-600">
      <div className="flex items-center gap-2">
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
        </span>
        <span className="text-emerald-700 font-bold">Sistema Online</span>
      </div>

      <div className="hidden sm:block w-px h-6 bg-slate-200"></div>

      <div className="flex items-center gap-2">
        <Activity size={18} className="text-blue-500" />
        <span>Verificando <strong className="text-slate-900">{sourceCount}</strong> fontes</span>
      </div>

      <div className="hidden sm:block w-px h-6 bg-slate-200"></div>

      <div className="flex items-center gap-2">
        <Filter size={18} className="text-purple-500" />
        <span>Filtro: <span className="bg-purple-100 text-purple-700 px-2 py-0.5 rounded text-xs uppercase tracking-wide">{activeFilter}</span></span>
      </div>
    </div>
  );
};