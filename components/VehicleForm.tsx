
import React, { useState } from 'react';
import { Vehicle, Company } from '../types';
import { Save, Truck, User, Building2, ShieldCheck, Timer, FileText, History } from 'lucide-react';

interface VehicleFormProps {
  companyId?: string;
  companies?: Company[];
  onSubmit: (vehicle: Vehicle) => void;
  onCancel: () => void;
}

const VehicleForm: React.FC<VehicleFormProps> = ({ companyId, companies, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    companyId: companyId || (companies && companies.length > 0 ? companies[0].id : ''),
    plate: '',
    detranInspectionDate: '',
    demutranInspectionDate: '',
    driverName: '',
    driverLicenseExpiration: '',
    manufacturingYear: new Date().getFullYear(),
    specifications: '',
    insuranceExpiration: '',
    chronographExpiration: '',
    maxAgeYears: 10 // Default limit
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.plate || !formData.driverName || !formData.companyId) return;

    onSubmit({
      id: crypto.randomUUID(),
      ...formData,
      manufacturingYear: Number(formData.manufacturingYear),
      maxAgeYears: Number(formData.maxAgeYears)
    } as Vehicle);
  };

  return (
    <div className="animate-in fade-in zoom-in-95 duration-300 pb-12">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xl space-y-5">
        <div className="flex items-center gap-2 mb-2">
           <Truck className="w-5 h-5 text-blue-600" />
           <h2 className="text-xl font-bold text-slate-800">Novo Veículo</h2>
        </div>
        
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider ml-1 flex items-center gap-1">
            <Building2 className="w-3 h-3" /> Selecionar Contrato
          </label>
          <select 
            required
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all font-medium"
            value={formData.companyId}
            onChange={e => setFormData({...formData, companyId: e.target.value})}
          >
            <option value="" disabled>Escolha o contrato...</option>
            {companies?.map(c => (
              <option key={c.id} value={c.id}>
                {c.name} - Contrato: {c.contractNumber}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider ml-1">Placa</label>
            <input 
              type="text" 
              required
              maxLength={7}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all font-mono font-bold text-slate-800 uppercase"
              value={formData.plate}
              onChange={e => setFormData({...formData, plate: e.target.value.toUpperCase()})}
              placeholder="ABC1234"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider ml-1">Ano Fabricação</label>
            <input 
              type="number" 
              required
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all font-medium text-slate-800"
              value={formData.manufacturingYear}
              onChange={e => setFormData({...formData, manufacturingYear: parseInt(e.target.value)})}
              min={1990}
              max={new Date().getFullYear() + 1}
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider ml-1 flex items-center gap-1 text-orange-600">
            <History className="w-3 h-3" /> Limite de Idade do Veículo (Anos)
          </label>
          <input 
            type="number" 
            required
            className="w-full px-4 py-3 bg-orange-50/30 border border-orange-100 rounded-2xl focus:ring-2 focus:ring-orange-500 focus:outline-none transition-all font-bold text-orange-800"
            value={formData.maxAgeYears}
            onChange={e => setFormData({...formData, maxAgeYears: parseInt(e.target.value)})}
            min={1}
            max={50}
          />
          <p className="text-[9px] text-slate-400 ml-1">Quantidade de anos máxima permitida para este contrato.</p>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider ml-1 flex items-center gap-1">
            <FileText className="w-3 h-3" /> Especificações do Veículo
          </label>
          <textarea 
            rows={2}
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all resize-none"
            value={formData.specifications}
            onChange={e => setFormData({...formData, specifications: e.target.value})}
            placeholder="Ex: Ar-condicionado, 45 lugares, adaptado..."
          />
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider ml-1 flex items-center gap-1">
            <User className="w-3 h-3" /> Motorista
          </label>
          <input 
            type="text" 
            required
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
            value={formData.driverName}
            onChange={e => setFormData({...formData, driverName: e.target.value})}
            placeholder="Nome Completo"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider ml-1">Vencimento CNH</label>
            <input 
              type="date" 
              required
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
              value={formData.driverLicenseExpiration}
              onChange={e => setFormData({...formData, driverLicenseExpiration: e.target.value})}
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider ml-1 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-emerald-500" /> Validade do Seguro
            </label>
            <input 
              type="date" 
              required
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
              value={formData.insuranceExpiration}
              onChange={e => setFormData({...formData, insuranceExpiration: e.target.value})}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider ml-1">Vistoria Detran</label>
            <input 
              type="date" 
              required
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
              value={formData.detranInspectionDate}
              onChange={e => setFormData({...formData, detranInspectionDate: e.target.value})}
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider ml-1">Vistoria Demutran</label>
            <input 
              type="date" 
              required
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
              value={formData.demutranInspectionDate}
              onChange={e => setFormData({...formData, demutranInspectionDate: e.target.value})}
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider ml-1 flex items-center gap-1">
            <Timer className="w-3 h-3 text-orange-500" /> Validade do Cronógrafo
          </label>
          <input 
            type="date" 
            required
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
            value={formData.chronographExpiration}
            onChange={e => setFormData({...formData, chronographExpiration: e.target.value})}
          />
        </div>

        <div className="flex gap-3 pt-6">
          <button 
            type="button"
            onClick={onCancel}
            className="flex-1 px-4 py-3 bg-slate-100 text-slate-600 font-bold rounded-2xl active:scale-95 transition-all"
          >
            Cancelar
          </button>
          <button 
            type="submit"
            className="flex-1 px-4 py-3 bg-indigo-600 text-white font-bold rounded-2xl shadow-lg shadow-indigo-100 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <Save className="w-5 h-5" />
            Cadastrar
          </button>
        </div>
      </form>
    </div>
  );
};

export default VehicleForm;
