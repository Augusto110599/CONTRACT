
import React from 'react';
import { Company, Vehicle, AlertSettings } from '../types';
import { Truck, Plus, Trash2, Calendar, User, FileText, BadgeDollarSign, ClipboardCheck, History, ShieldCheck, Timer, Info } from 'lucide-react';

interface CompanyDetailProps {
  company: Company;
  vehicles: Vehicle[];
  settings: AlertSettings;
  onAddVehicleClick: () => void;
  onDeleteVehicle: (id: string) => void;
}

const CompanyDetail: React.FC<CompanyDetailProps> = ({ company, vehicles, settings, onAddVehicleClick, onDeleteVehicle }) => {
  const isExpired = (dateStr: string) => dateStr ? new Date(dateStr) < new Date() : false;
  
  const isNearExpiration = (dateStr: string, days: number) => {
    if (!dateStr) return false;
    const date = new Date(dateStr);
    const now = new Date();
    const thresholdDate = new Date(now.getTime() + (days * 24 * 60 * 60 * 1000));
    return date > now && date < thresholdDate;
  };

  const getDateStatusClass = (dateStr: string, thresholdDays: number) => {
    if (isExpired(dateStr)) return 'text-red-600 bg-red-50 font-bold border-red-100';
    if (isNearExpiration(dateStr, thresholdDays)) return 'text-amber-600 bg-amber-50 font-bold border-amber-100';
    return 'text-slate-600 bg-slate-50 border-slate-100';
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  };

  const formatDate = (dateStr: string) => dateStr ? new Date(dateStr).toLocaleDateString('pt-BR') : 'N/A';

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500 pb-12">
      {/* Company Header Card */}
      <section className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-6">
        <div className="flex items-start gap-4">
          <div className="p-4 bg-blue-600 text-white rounded-2xl shadow-lg shadow-blue-100 shrink-0">
            <FileText className="w-7 h-7" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-slate-800 leading-tight">{company.name}</h2>
            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1">
              <p className="text-sm text-slate-500 flex items-center gap-1">
                <span className="font-bold text-slate-400">Contrato:</span> {company.contractNumber}
              </p>
              {company.ordinanceNumber && (
                <p className="text-sm text-slate-500 flex items-center gap-1">
                  <span className="font-bold text-slate-400">Portaria:</span> {company.ordinanceNumber}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Contract Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <div className="flex items-center gap-2 mb-2">
              <BadgeDollarSign className="w-4 h-4 text-blue-500" />
              <h4 className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Valor do Contrato</h4>
            </div>
            <p className="text-slate-800 font-bold text-lg">{formatCurrency(company.contractValue)}</p>
            <p className="text-[10px] font-medium text-slate-400 uppercase italic">Cobrança {company.contractValueType}</p>
          </div>

          <div className={`bg-slate-50 p-4 rounded-2xl border ${getDateStatusClass(company.contractExpirationDate, settings.contractWarning)}`}>
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-4 h-4 text-slate-400" />
              <h4 className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Vencimento</h4>
            </div>
            <p className="font-bold text-lg">{formatDate(company.contractExpirationDate)}</p>
            <p className="text-[10px] font-medium opacity-60 uppercase italic">Início: {formatDate(company.contractStartDate)}</p>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <div className="flex items-center gap-2 mb-2">
              <ClipboardCheck className="w-4 h-4 text-slate-400" />
              <h4 className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Empenho</h4>
            </div>
            <p className="text-slate-800 font-bold text-lg">{company.commitmentNumber || 'N/A'}</p>
            <p className="text-[10px] font-medium text-slate-400 uppercase italic">Identificador Fiscal</p>
          </div>
        </div>

        <div className="bg-slate-50/50 p-4 rounded-2xl border border-dashed border-slate-200">
          <h4 className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1 flex items-center gap-1">
            <History className="w-3 h-3" /> Objeto / Serviço
          </h4>
          <p className="text-slate-700 text-sm italic">"{company.service}"</p>
        </div>
      </section>

      {/* Fleet Header */}
      <div className="flex items-center justify-between px-1 pt-2">
        <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
          <Truck className="w-5 h-5 text-blue-600" />
          Frota Vinculada ({vehicles.length})
        </h3>
        <button 
          onClick={onAddVehicleClick}
          className="flex items-center gap-2 bg-slate-800 text-white px-4 py-2 rounded-xl text-sm font-semibold active:scale-95 transition-all shadow-sm"
        >
          <Plus className="w-4 h-4" />
          Adicionar Veículo
        </button>
      </div>

      {/* Vehicle Grid */}
      <div className="grid gap-4">
        {vehicles.length > 0 ? vehicles.map(vehicle => (
          <div key={vehicle.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden group hover:border-blue-100 transition-colors">
            <div className="bg-slate-50 px-5 py-3 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="bg-slate-800 text-white font-mono font-bold px-3 py-1 rounded-md text-sm border-t-2 border-blue-500 shadow-inner">
                  {vehicle.plate.toUpperCase()}
                </span>
                <span className="text-xs font-semibold text-slate-400">Ano: {vehicle.manufacturingYear}</span>
                <span className="text-[10px] font-bold bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <History className="w-2.5 h-2.5" /> Limite: {vehicle.maxAgeYears || settings.vehicleAgeLimit} anos
                </span>
              </div>
              <button 
                onClick={() => onDeleteVehicle(vehicle.id)}
                className="p-1.5 text-slate-300 hover:text-red-500 hover:bg-white rounded-lg transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            
            <div className="p-5 space-y-4">
              {/* Driver and Specifications Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-slate-600">
                    <User className="w-4 h-4 text-slate-400" />
                    <span className="text-sm font-semibold">{vehicle.driverName}</span>
                  </div>
                  <div className={`flex flex-col p-2.5 rounded-xl border ${getDateStatusClass(vehicle.driverLicenseExpiration, settings.driverLicense)}`}>
                    <span className="text-[9px] uppercase font-black opacity-60 tracking-wider">Validade CNH Motorista</span>
                    <span className="text-sm">{formatDate(vehicle.driverLicenseExpiration)}</span>
                  </div>
                </div>

                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <h4 className="text-[9px] uppercase font-black text-slate-400 tracking-wider mb-1 flex items-center gap-1">
                    <Info className="w-3 h-3" /> Especificações
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed italic">
                    {vehicle.specifications || "Nenhuma especificação cadastrada."}
                  </p>
                </div>
              </div>

              {/* Vistorias and Seguros Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2">
                <div className={`flex flex-col p-2.5 rounded-xl border ${getDateStatusClass(vehicle.detranInspectionDate, settings.detranInspection)}`}>
                  <span className="text-[9px] uppercase font-black opacity-60 tracking-wider">Vistoria Detran</span>
                  <span className="text-sm">{formatDate(vehicle.detranInspectionDate)}</span>
                </div>
                <div className={`flex flex-col p-2.5 rounded-xl border ${getDateStatusClass(vehicle.demutranInspectionDate, settings.demutranInspection)}`}>
                  <span className="text-[9px] uppercase font-black opacity-60 tracking-wider">Vistoria Demutran</span>
                  <span className="text-sm">{formatDate(vehicle.demutranInspectionDate)}</span>
                </div>
                <div className={`flex flex-col p-2.5 rounded-xl border ${getDateStatusClass(vehicle.insuranceExpiration, settings.insurance)}`}>
                  <span className="text-[9px] uppercase font-black opacity-60 tracking-wider flex items-center gap-1">
                    <ShieldCheck className="w-2.5 h-2.5" /> Seguro
                  </span>
                  <span className="text-sm">{formatDate(vehicle.insuranceExpiration)}</span>
                </div>
                <div className={`flex flex-col p-2.5 rounded-xl border ${getDateStatusClass(vehicle.chronographExpiration, settings.chronograph)}`}>
                  <span className="text-[9px] uppercase font-black opacity-60 tracking-wider flex items-center gap-1">
                    <Timer className="w-2.5 h-2.5" /> Cronógrafo
                  </span>
                  <span className="text-sm">{formatDate(vehicle.chronographExpiration)}</span>
                </div>
              </div>
            </div>
          </div>
        )) : (
          <div className="bg-white p-12 rounded-2xl border border-dashed border-slate-200 text-center">
            <Truck className="w-12 h-12 text-slate-200 mx-auto mb-3" />
            <p className="text-slate-400 text-sm">A frota está vazia.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CompanyDetail;
