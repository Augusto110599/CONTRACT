
import React, { useState } from 'react';
import { Company } from '../types';
import { Search, Building2, MoreVertical, Eye, Trash2, Plus } from 'lucide-react';

interface CompanyListProps {
  companies: Company[];
  onAddClick: () => void;
  onViewCompany: (id: string) => void;
  onDeleteCompany: (id: string) => void;
}

const CompanyList: React.FC<CompanyListProps> = ({ companies, onAddClick, onViewCompany, onDeleteCompany }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCompanies = companies.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.contractNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-2xl font-bold text-slate-800">Empresas</h2>
          <button 
            onClick={onAddClick}
            className="bg-blue-600 text-white p-2 rounded-xl shadow-lg shadow-blue-200 hover:bg-blue-700 active:scale-95 transition-all"
          >
            <Plus className="w-6 h-6" />
          </button>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Buscar por nome ou contrato..."
            className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none shadow-sm transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid gap-4">
        {filteredCompanies.length > 0 ? filteredCompanies.map(company => (
          <div 
            key={company.id}
            className="group bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
          >
            <div className="flex items-start justify-between">
              <div 
                className="flex-1 cursor-pointer" 
                onClick={() => onViewCompany(company.id)}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="p-1.5 bg-blue-50 text-blue-600 rounded-lg">
                    <Building2 className="w-4 h-4" />
                  </span>
                  <h3 className="font-bold text-slate-800 text-lg">{company.name}</h3>
                </div>
                <div className="space-y-1 ml-9">
                  <p className="text-sm text-slate-500">Contrato: <span className="font-semibold text-slate-700">{company.contractNumber}</span></p>
                  <p className="text-xs text-slate-400 line-clamp-1">{company.service}</p>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <button 
                  onClick={() => onDeleteCompany(company.id)}
                  className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => onViewCompany(company.id)}
                  className="p-2 text-slate-300 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  <Eye className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        )) : (
          <div className="text-center py-12 text-slate-400">
            <p>Nenhuma empresa encontrada.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CompanyList;
