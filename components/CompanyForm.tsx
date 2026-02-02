
import React, { useState } from 'react';
import { Company } from '../types';
import { Save, Calendar, FileText, DollarSign, Tag } from 'lucide-react';

interface CompanyFormProps {
  onSubmit: (company: Company) => void;
  onCancel: () => void;
}

const CompanyForm: React.FC<CompanyFormProps> = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    contractNumber: '',
    service: '',
    contractStartDate: '',
    contractExpirationDate: '',
    ordinanceNumber: '',
    commitmentNumber: '',
    contractValue: 0,
    contractValueType: 'mensal' as 'global' | 'mensal' | 'diária'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.contractNumber || !formData.contractExpirationDate) return;

    onSubmit({
      id: crypto.randomUUID(),
      ...formData,
      createdAt: new Date().toISOString()
    });
  };

  return (
    <div className="animate-in fade-in zoom-in-95 duration-300 pb-10">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xl space-y-6">
        <div className="border-b border-slate-100 pb-4">
          <h2 className="text-xl font-bold text-slate-800">Novo Cadastro de Empresa</h2>
          <p className="text-xs text-slate-400">Preencha os dados contratuais da empresa parceira.</p>
        </div>
        
        <div className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider ml-1">Razão Social / Nome</label>
            <input 
              type="text" 
              required
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
              placeholder="Ex: Logística Transportes LTDA"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider ml-1 flex items-center gap-1">
                <FileText className="w-3 h-3" /> Nº do Contrato
              </label>
              <input 
                type="text" 
                required
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                value={formData.contractNumber}
                onChange={e => setFormData({...formData, contractNumber: e.target.value})}
                placeholder="Ex: 2023/001-A"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider ml-1">Portaria / Decreto</label>
              <input 
                type="text" 
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                value={formData.ordinanceNumber}
                onChange={e => setFormData({...formData, ordinanceNumber: e.target.value})}
                placeholder="Ex: Portaria 042/2024"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider ml-1">Número do Empenho</label>
              <input 
                type="text" 
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                value={formData.commitmentNumber}
                onChange={e => setFormData({...formData, commitmentNumber: e.target.value})}
                placeholder="Ex: 12345/2024"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider ml-1 flex items-center gap-1">
                <DollarSign className="w-3 h-3" /> Valor e Periodicidade
              </label>
              <div className="flex gap-2">
                <input 
                  type="number" 
                  step="0.01"
                  className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                  value={formData.contractValue}
                  onChange={e => setFormData({...formData, contractValue: parseFloat(e.target.value)})}
                  placeholder="0,00"
                />
                <select 
                  className="w-32 px-2 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all text-xs font-semibold"
                  value={formData.contractValueType}
                  onChange={e => setFormData({...formData, contractValueType: e.target.value as any})}
                >
                  <option value="global">Global</option>
                  <option value="mensal">Mensal</option>
                  <option value="diária">Diária</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider ml-1 flex items-center gap-1">
                <Calendar className="w-3 h-3" /> Início do Contrato
              </label>
              <input 
                type="date" 
                required
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                value={formData.contractStartDate}
                onChange={e => setFormData({...formData, contractStartDate: e.target.value})}
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider ml-1 flex items-center gap-1">
                <Calendar className="w-3 h-3" /> Fim do Contrato (Validade)
              </label>
              <input 
                type="date" 
                required
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                value={formData.contractExpirationDate}
                onChange={e => setFormData({...formData, contractExpirationDate: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider ml-1 flex items-center gap-1">
              <Tag className="w-3 h-3" /> Serviço Ofertado
            </label>
            <textarea 
              rows={2}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all resize-none"
              value={formData.service}
              onChange={e => setFormData({...formData, service: e.target.value})}
              placeholder="Descreva o objeto do contrato..."
            />
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <button 
            type="button"
            onClick={onCancel}
            className="flex-1 px-4 py-3 bg-slate-100 text-slate-600 font-bold rounded-2xl active:scale-95 transition-all"
          >
            Cancelar
          </button>
          <button 
            type="submit"
            className="flex-1 px-4 py-3 bg-blue-600 text-white font-bold rounded-2xl shadow-lg shadow-blue-100 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <Save className="w-5 h-5" />
            Salvar Empresa
          </button>
        </div>
      </form>
    </div>
  );
};

export default CompanyForm;
