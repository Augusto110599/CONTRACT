
import React, { useState } from 'react';
import { AlertSettings } from '../types';
import { Save, Bell, Clock, ShieldCheck, Timer, FileWarning, User, CalendarDays, History } from 'lucide-react';

interface SettingsProps {
  settings: AlertSettings;
  onSave: (settings: AlertSettings) => void;
}

const Settings: React.FC<SettingsProps> = ({ settings, onSave }) => {
  const [formData, setFormData] = useState<AlertSettings>({ ...settings });

  const handleChange = (field: keyof AlertSettings, value: string) => {
    const numValue = parseInt(value) || 0;
    setFormData(prev => ({ ...prev, [field]: numValue }));
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      <div className="flex flex-col gap-1 px-1">
        <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <Bell className="w-6 h-6 text-blue-600" />
          Configurações de Alertas
        </h2>
        <p className="text-sm text-slate-500">Defina com quantos dias de antecedência você deseja ser avisado sobre cada vencimento.</p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden">
        <div className="p-6 space-y-8">
          {/* Contracts Section */}
          <section className="space-y-4">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2 border-b border-slate-50 pb-2">
              <FileWarning className="w-4 h-4" /> Gestão de Contratos
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Aviso Prévio (Dias)</label>
                <div className="relative">
                  <input 
                    type="number"
                    className="w-full pl-4 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                    value={formData.contractWarning}
                    onChange={e => handleChange('contractWarning', e.target.value)}
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">DIAS</span>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-red-600 flex items-center gap-1">
                  Aviso Crítico (Dias) <span className="text-[10px] bg-red-100 px-1.5 rounded uppercase">Urgente</span>
                </label>
                <div className="relative">
                  <input 
                    type="number"
                    className="w-full pl-4 pr-12 py-3 bg-red-50/30 border border-red-100 rounded-2xl focus:ring-2 focus:ring-red-500 focus:outline-none transition-all text-red-700 font-bold"
                    value={formData.contractCritical}
                    onChange={e => handleChange('contractCritical', e.target.value)}
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-red-300">DIAS</span>
                </div>
              </div>
            </div>
          </section>

          {/* Vehicle Expiration Section */}
          <section className="space-y-4">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2 border-b border-slate-50 pb-2">
              <CalendarDays className="w-4 h-4" /> Vistorias e Documentos
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Vistoria Detran</label>
                <div className="relative">
                  <input 
                    type="number"
                    className="w-full pl-4 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-2xl"
                    value={formData.detranInspection}
                    onChange={e => handleChange('detranInspection', e.target.value)}
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">DIAS</span>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Vistoria Demutran</label>
                <div className="relative">
                  <input 
                    type="number"
                    className="w-full pl-4 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-2xl"
                    value={formData.demutranInspection}
                    onChange={e => handleChange('demutranInspection', e.target.value)}
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">DIAS</span>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 flex items-center gap-1">
                  <User className="w-3 h-3 text-slate-400" /> CNH Motorista
                </label>
                <div className="relative">
                  <input 
                    type="number"
                    className="w-full pl-4 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-2xl"
                    value={formData.driverLicense}
                    onChange={e => handleChange('driverLicense', e.target.value)}
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">DIAS</span>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-emerald-500" /> Seguro Veicular
                </label>
                <div className="relative">
                  <input 
                    type="number"
                    className="w-full pl-4 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-2xl"
                    value={formData.insurance}
                    onChange={e => handleChange('insurance', e.target.value)}
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">DIAS</span>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 flex items-center gap-1">
                  <Timer className="w-3 h-3 text-orange-500" /> Cronógrafo
                </label>
                <div className="relative">
                  <input 
                    type="number"
                    className="w-full pl-4 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-2xl"
                    value={formData.chronograph}
                    onChange={e => handleChange('chronograph', e.target.value)}
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">DIAS</span>
                </div>
              </div>
            </div>
          </section>

          {/* Manufacturing Year / Age Section */}
          <section className="space-y-4">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2 border-b border-slate-50 pb-2">
              <History className="w-4 h-4" /> Ano de Fabricação (Limite)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Idade Máxima (Anos)</label>
                <div className="relative">
                  <input 
                    type="number"
                    className="w-full pl-4 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-2xl"
                    value={formData.vehicleAgeLimit}
                    onChange={e => handleChange('vehicleAgeLimit', e.target.value)}
                    placeholder="Ex: 10"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">ANOS</span>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Aviso Prévio (Dias)</label>
                <div className="relative">
                  <input 
                    type="number"
                    className="w-full pl-4 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-2xl"
                    value={formData.vehicleAgeWarning}
                    onChange={e => handleChange('vehicleAgeWarning', e.target.value)}
                    placeholder="Ex: 60"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">DIAS</span>
                </div>
              </div>
            </div>
            <p className="text-[10px] text-slate-400 italic">O sistema avisará quando o veículo atingir o limite de idade com base no ano de fabricação.</p>
          </section>
        </div>

        <div className="p-6 bg-slate-50 border-t border-slate-100">
          <button 
            onClick={() => onSave(formData)}
            className="w-full py-4 bg-blue-600 text-white font-bold rounded-2xl shadow-lg shadow-blue-100 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          >
            <Save className="w-5 h-5" />
            Salvar Configurações
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
