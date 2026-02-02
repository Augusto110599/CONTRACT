
import React, { useState, useEffect, useMemo } from 'react';
import { 
  LayoutDashboard, 
  Building2, 
  Plus, 
  Truck, 
  ChevronLeft, 
  AlertTriangle, 
  Calendar, 
  ClipboardList,
  Search,
  Trash2,
  FileText,
  X,
  Settings as SettingsIcon
} from 'lucide-react';
import { Company, Vehicle, ViewState, AlertSettings } from './types';

// Components
import Dashboard from './components/Dashboard';
import CompanyList from './components/CompanyList';
import CompanyDetail from './components/CompanyDetail';
import CompanyForm from './components/CompanyForm';
import VehicleForm from './components/VehicleForm';
import VehicleList from './components/VehicleList';
import Settings from './components/Settings';

const STORAGE_KEY = 'contract_fleet_manager_data_v1';
const SETTINGS_KEY = 'contract_fleet_manager_settings_v1';

const DEFAULT_SETTINGS: AlertSettings = {
  contractWarning: 30,
  contractCritical: 20,
  detranInspection: 30,
  demutranInspection: 30,
  driverLicense: 30,
  insurance: 30,
  chronograph: 30,
  vehicleAgeLimit: 10,
  vehicleAgeWarning: 60
};

const App: React.FC = () => {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [settings, setSettings] = useState<AlertSettings>(DEFAULT_SETTINGS);
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(null);
  const [isPlusMenuOpen, setIsPlusMenuOpen] = useState(false);

  // Load data
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      try {
        const { companies: savedCompanies, vehicles: savedVehicles } = JSON.parse(savedData);
        setCompanies(savedCompanies || []);
        setVehicles(savedVehicles || []);
      } catch (e) {
        console.error("Error loading data", e);
      }
    }

    const savedSettings = localStorage.getItem(SETTINGS_KEY);
    if (savedSettings) {
      try {
        setSettings(JSON.parse(savedSettings));
      } catch (e) {
        console.error("Error loading settings", e);
      }
    }
  }, []);

  // Persist data
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ companies, vehicles }));
  }, [companies, vehicles]);

  // Persist settings
  useEffect(() => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  }, [settings]);

  const addCompany = (company: Company) => {
    setCompanies([...companies, company]);
    setCurrentView('companies');
    setIsPlusMenuOpen(false);
  };

  const removeCompany = (id: string) => {
    if (confirm('Deseja realmente excluir esta empresa e todos os seus veículos?')) {
      setCompanies(companies.filter(c => c.id !== id));
      setVehicles(vehicles.filter(v => v.companyId !== id));
      if (selectedCompanyId === id) setSelectedCompanyId(null);
      setCurrentView('companies');
    }
  };

  const addVehicle = (vehicle: Vehicle) => {
    setVehicles([...vehicles, vehicle]);
    setSelectedCompanyId(vehicle.companyId);
    setCurrentView('company-detail');
    setIsPlusMenuOpen(false);
  };

  const removeVehicle = (id: string) => {
    if (confirm('Deseja excluir este veículo?')) {
      setVehicles(vehicles.filter(v => v.id !== id));
    }
  };

  const navigateToCompany = (id: string) => {
    setSelectedCompanyId(id);
    setCurrentView('company-detail');
  };

  const saveSettings = (newSettings: AlertSettings) => {
    setSettings(newSettings);
    setCurrentView('dashboard');
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 pb-24 md:pb-0 md:pt-16">
      <header className="fixed top-0 left-0 right-0 bg-white border-b border-slate-200 z-30 px-4 h-16 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-2">
          {['company-detail', 'add-company', 'add-vehicle', 'settings'].includes(currentView) && (
            <button 
              onClick={() => {
                if (currentView === 'company-detail') setCurrentView('companies');
                else if (currentView === 'add-company') setCurrentView('companies');
                else if (currentView === 'add-vehicle') setCurrentView('company-detail');
                else if (currentView === 'settings') setCurrentView('dashboard');
              }}
              className="p-2 -ml-2 hover:bg-slate-100 rounded-full transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-slate-600" />
            </button>
          )}
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            FleetManager
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setCurrentView('settings')}
            className={`p-2 rounded-full transition-colors ${currentView === 'settings' ? 'bg-blue-50 text-blue-600' : 'text-slate-400 hover:bg-slate-50'}`}
          >
            <SettingsIcon className="w-5 h-5" />
          </button>
          {currentView === 'dashboard' && (
            <div className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-semibold">
              Ativo
            </div>
          )}
        </div>
      </header>

      <main className="flex-1 mt-16 px-4 py-6 w-full max-w-4xl mx-auto overflow-y-auto">
        {currentView === 'dashboard' && (
          <Dashboard 
            companies={companies} 
            vehicles={vehicles} 
            settings={settings}
            onNavigateToCompany={navigateToCompany}
          />
        )}
        
        {currentView === 'companies' && (
          <CompanyList 
            companies={companies} 
            onAddClick={() => setCurrentView('add-company')}
            onViewCompany={navigateToCompany}
            onDeleteCompany={removeCompany}
          />
        )}

        {currentView === 'vehicles-list' && (
          <VehicleList 
            vehicles={vehicles}
            companies={companies}
            settings={settings}
            onViewCompany={navigateToCompany}
          />
        )}

        {currentView === 'company-detail' && selectedCompanyId && (
          <CompanyDetail 
            company={companies.find(c => c.id === selectedCompanyId)!}
            vehicles={vehicles.filter(v => v.companyId === selectedCompanyId)}
            settings={settings}
            onAddVehicleClick={() => setCurrentView('add-vehicle')}
            onDeleteVehicle={removeVehicle}
          />
        )}

        {currentView === 'add-company' && (
          <CompanyForm onSubmit={addCompany} onCancel={() => setCurrentView('companies')} />
        )}

        {currentView === 'add-vehicle' && (
          <VehicleForm 
            companyId={selectedCompanyId || undefined} 
            companies={companies}
            onSubmit={addVehicle} 
            onCancel={() => selectedCompanyId ? setCurrentView('company-detail') : setCurrentView('vehicles-list')} 
          />
        )}

        {currentView === 'settings' && (
          <Settings settings={settings} onSave={saveSettings} />
        )}
      </main>

      {isPlusMenuOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex flex-col justify-end p-6 animate-in fade-in duration-300"
          onClick={() => setIsPlusMenuOpen(false)}
        >
          <div 
            className="bg-white rounded-3xl p-6 shadow-2xl space-y-4 animate-in slide-in-from-bottom-8 duration-300"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-bold text-slate-800 text-lg">O que deseja cadastrar?</h3>
              <button onClick={() => setIsPlusMenuOpen(false)} className="p-2 bg-slate-100 rounded-full text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>
            <button 
              onClick={() => { setCurrentView('add-company'); setIsPlusMenuOpen(false); }}
              className="w-full flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50 border border-slate-100 transition-colors"
            >
              <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
                <Building2 className="w-6 h-6" />
              </div>
              <div className="text-left">
                <p className="font-bold text-slate-700">Nova Empresa</p>
                <p className="text-xs text-slate-400">Cadastrar contrato e detalhes da empresa</p>
              </div>
            </button>
            <button 
              onClick={() => { setCurrentView('add-vehicle'); setIsPlusMenuOpen(false); }}
              className="w-full flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50 border border-slate-100 transition-colors"
            >
              <div className="p-3 bg-indigo-100 text-indigo-600 rounded-xl">
                <Truck className="w-6 h-6" />
              </div>
              <div className="text-left">
                <p className="font-bold text-slate-700">Novo Veículo</p>
                <p className="text-xs text-slate-400">Cadastrar placa, motorista e vistorias</p>
              </div>
            </button>
          </div>
        </div>
      )}

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-2 py-3 flex justify-around items-center z-40 shadow-[0_-4px_12px_rgba(0,0,0,0.03)] md:top-0 md:bottom-auto md:border-t-0 md:border-b md:h-16">
        <button 
          onClick={() => { setCurrentView('dashboard'); setIsPlusMenuOpen(false); }}
          className={`flex flex-col items-center gap-1 min-w-[64px] transition-colors ${currentView === 'dashboard' ? 'text-blue-600' : 'text-slate-400'}`}
        >
          <LayoutDashboard className="w-6 h-6" />
          <span className="text-[10px] font-bold">Início</span>
        </button>
        <button 
          onClick={() => { setCurrentView('companies'); setIsPlusMenuOpen(false); }}
          className={`flex flex-col items-center gap-1 min-w-[64px] transition-colors ${currentView === 'companies' || (currentView === 'company-detail' && selectedCompanyId) ? 'text-blue-600' : 'text-slate-400'}`}
        >
          <Building2 className="w-6 h-6" />
          <span className="text-[10px] font-bold">Empresas</span>
        </button>
        <button 
          onClick={() => { setCurrentView('vehicles-list'); setIsPlusMenuOpen(false); }}
          className={`flex flex-col items-center gap-1 min-w-[64px] transition-colors ${currentView === 'vehicles-list' ? 'text-blue-600' : 'text-slate-400'}`}
        >
          <Truck className="w-6 h-6" />
          <span className="text-[10px] font-bold">Veículos</span>
        </button>
        <button 
          onClick={() => setIsPlusMenuOpen(true)}
          className="flex flex-col items-center gap-1 min-w-[64px] text-blue-600"
        >
          <div className="bg-blue-600 text-white p-2 rounded-2xl shadow-lg shadow-blue-200 -mt-8 active:scale-90 transition-transform">
            <Plus className="w-6 h-6" />
          </div>
          <span className="text-[10px] font-bold mt-1">Novo</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
