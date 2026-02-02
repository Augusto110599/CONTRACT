
import React, { useState } from 'react';
import { Vehicle, Company, AlertSettings } from '../types';
import { Search, Truck, Building2, ChevronRight, User, Calendar } from 'lucide-react';

interface VehicleListProps {
  vehicles: Vehicle[];
  companies: Company[];
  settings: AlertSettings;
  onViewCompany: (companyId: string) => void;
}

const VehicleList: React.FC<VehicleListProps> = ({ vehicles, companies, settings, onViewCompany }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const getCompanyName = (companyId: string) => 
    companies.find(c => c.id === companyId)?.name || 'Empresa não encontrada';

  const filteredVehicles = vehicles.filter(v => 
    v.plate.toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.driverName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const isExpired = (dateStr: string) => dateStr ? new Date(dateStr) < new Date() : false;
  
  const isNearExpiration = (dateStr: string, days: number) => {
    if (!dateStr) return false;
    const date = new Date(dateStr);
    const now = new Date();
    const thresholdDate = new Date(now.getTime() + (days * 24 * 60 * 60 * 1000));
    return date > now && date < thresholdDate;
  };

  const getStatusDot = (v: Vehicle) => {
    const checks = [
      { date: v.detranInspectionDate, days: settings.detranInspection },
      { date: v.demutranInspectionDate, days: settings.demutranInspection },
      { date: v.driverLicenseExpiration, days: settings.driverLicense },
      { date: v.insuranceExpiration, days: settings.insurance },
      { date: v.chronographExpiration, days: settings.chronograph }
    ];

    if (checks.some(c => isExpired(c.date))) return 'bg-red-500';
    if (checks.some(c => isNearExpiration(c.date, c.days))) return 'bg-amber-500';
    return 'bg-emerald-500';
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      <div className="flex flex-col gap-4">
        <h2 className="text-2xl font-bold text-slate-800 px-1">Frota Geral</h2>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Buscar por placa ou motorista..."
            className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none shadow-sm transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid gap-3">
        {filteredVehicles.length > 0 ? filteredVehicles.map(vehicle => (
          <div 
            key={vehicle.id}
            onClick={() => onViewCompany(vehicle.companyId)}
            className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4 active:scale-[0.98] transition-all cursor-pointer group hover:border-blue-100"
          >
            <div className="relative">
              <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-500 transition-colors">
                <Truck className="w-6 h-6" />
              </div>
              <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${getStatusDot(vehicle)}`} />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-slate-800 text-sm bg-slate-100 px-2 py-0.5 rounded border-t border-slate-200">
                  {vehicle.plate.toUpperCase()}
                </span>
                <span className="text-[10px] text-slate-400 font-bold uppercase truncate flex items-center gap-1">
                  <Building2 className="w-3 h-3" /> {getCompanyName(vehicle.companyId)}
                </span>
              </div>
              <div className="flex items-center gap-3 mt-1.5 text-xs text-slate-500">
                <span className="flex items-center gap-1 truncate">
                  <User className="w-3 h-3 text-slate-400" /> {vehicle.driverName}
                </span>
              </div>
            </div>
            
            <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-blue-400" />
          </div>
        )) : (
          <div className="text-center py-12 bg-white rounded-3xl border border-dashed border-slate-200">
            <Truck className="w-10 h-10 text-slate-200 mx-auto mb-2" />
            <p className="text-slate-400 text-sm font-medium">Nenhum veículo encontrado.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default VehicleList;
