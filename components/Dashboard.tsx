
import React, { useMemo } from 'react';
import { Company, Vehicle, AlertSettings } from '../types';
import { AlertTriangle, Clock, Truck, Building2, ChevronRight, ClipboardList, FileWarning, ShieldCheck, Timer, AlertCircle, History, Calendar } from 'lucide-react';

interface DashboardProps {
  companies: Company[];
  vehicles: Vehicle[];
  settings: AlertSettings;
  onNavigateToCompany: (id: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ companies, vehicles, settings, onNavigateToCompany }) => {
  const formatDate = (dateStr: string) => dateStr ? new Date(dateStr).toLocaleDateString('pt-BR') : 'N/A';

  const stats = useMemo(() => {
    const now = new Date();
    const currentYear = now.getFullYear();
    
    const alerts = {
      expired: [] as any[],
      warning: [] as any[],
      critical: [] as any[]
    };

    // Thresholds from settings
    const contractWarningDate = new Date(now.getTime() + (settings.contractWarning * 24 * 60 * 60 * 1000));
    const contractCriticalDate = new Date(now.getTime() + (settings.contractCritical * 24 * 60 * 60 * 1000));
    
    const detranDateLimit = new Date(now.getTime() + (settings.detranInspection * 24 * 60 * 60 * 1000));
    const demutranDateLimit = new Date(now.getTime() + (settings.demutranInspection * 24 * 60 * 60 * 1000));
    const licenseDateLimit = new Date(now.getTime() + (settings.driverLicense * 24 * 60 * 60 * 1000));
    const insuranceDateLimit = new Date(now.getTime() + (settings.insurance * 24 * 60 * 60 * 1000));
    const chronographDateLimit = new Date(now.getTime() + (settings.chronograph * 24 * 60 * 60 * 1000));
    const ageWarningDateLimit = new Date(now.getTime() + (settings.vehicleAgeWarning * 24 * 60 * 60 * 1000));

    // Check Company Contract Expirations
    companies.forEach(c => {
      if (!c.contractExpirationDate) return;
      const expDate = new Date(c.contractExpirationDate);
      
      if (expDate <= now) {
        alerts.expired.push({ plate: 'CONTRATO', type: 'Contrato Vencido', companyId: c.id, name: c.name, date: c.contractExpirationDate });
      } else if (expDate <= contractCriticalDate) {
        const diffDays = Math.ceil((expDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
        alerts.critical.push({ plate: 'CONTRATO', type: 'Vencimento Crítico', companyId: c.id, name: c.name, daysLeft: diffDays, date: c.contractExpirationDate });
      } else if (expDate <= contractWarningDate) {
        alerts.warning.push({ plate: 'CONTRATO', type: 'Vencimento de Contrato', companyId: c.id, name: c.name, date: c.contractExpirationDate });
      }
    });

    // Check Vehicle dates and age
    vehicles.forEach(v => {
      // 1. Regular Date Checks
      const dateChecks = [
        { dateStr: v.detranInspectionDate, limit: detranDateLimit, type: 'Vistoria Detran' },
        { dateStr: v.demutranInspectionDate, limit: demutranDateLimit, type: 'Vistoria Demutran' },
        { dateStr: v.driverLicenseExpiration, limit: licenseDateLimit, type: 'CNH Motorista' },
        { dateStr: v.insuranceExpiration, limit: insuranceDateLimit, type: 'Seguro Veicular' },
        { dateStr: v.chronographExpiration, limit: chronographDateLimit, type: 'Validade Cronógrafo' }
      ];

      dateChecks.forEach(d => {
        const dateObj = new Date(d.dateStr);
        if (!d.dateStr || isNaN(dateObj.getTime())) return;
        if (dateObj <= now) {
          alerts.expired.push({ plate: v.plate, type: d.type, companyId: v.companyId, date: d.dateStr });
        } else if (dateObj <= d.limit) {
          alerts.warning.push({ plate: v.plate, type: d.type, companyId: v.companyId, date: d.dateStr });
        }
      });

      // 2. Vehicle Age Check
      // Use the specific vehicle limit if set (> 0), otherwise fallback to global setting
      const limitToUse = (v.maxAgeYears && v.maxAgeYears > 0) ? v.maxAgeYears : settings.vehicleAgeLimit;
      const age = currentYear - v.manufacturingYear;
      const expirationYear = v.manufacturingYear + limitToUse;
      const ageExpirationDate = new Date(expirationYear, 11, 31); // Dec 31 of limit year
      
      if (age >= limitToUse && currentYear >= expirationYear) {
        alerts.expired.push({ plate: v.plate, type: 'Limite de Idade Atingido', companyId: v.companyId, date: `${expirationYear}-12-31` });
      } else if (ageExpirationDate <= ageWarningDateLimit) {
        alerts.warning.push({ plate: v.plate, type: 'Vencimento por Idade', companyId: v.companyId, date: `${expirationYear}-12-31` });
      }
    });

    return {
      totalCompanies: companies.length,
      totalVehicles: vehicles.length,
      expiredCount: alerts.expired.length,
      warningCount: alerts.warning.length,
      criticalCount: alerts.critical.length,
      alerts
    };
  }, [companies, vehicles, settings]);

  const getCompanyName = (alert: any) => alert.name || companies.find(c => c.id === alert.companyId)?.name || 'Empresa desconhecida';

  const getIcon = (type: string, plate: string) => {
    if (plate === 'CONTRATO') return <FileWarning className="w-5 h-5" />;
    if (type.includes('Seguro')) return <ShieldCheck className="w-5 h-5" />;
    if (type.includes('Cronógrafo')) return <Timer className="w-5 h-5" />;
    if (type.includes('Idade')) return <History className="w-5 h-5" />;
    return <Clock className="w-5 h-5" />;
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      
      {/* Critical Alerts Banner */}
      {stats.criticalCount > 0 && (
        <div className="space-y-3">
          {stats.alerts.critical.map((alert, idx) => (
            <div 
              key={`crit-${idx}`}
              onClick={() => onNavigateToCompany(alert.companyId)}
              className="relative overflow-hidden bg-gradient-to-br from-orange-500 to-red-600 p-5 rounded-3xl shadow-xl shadow-red-200 text-white cursor-pointer active:scale-[0.98] transition-all group"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                <AlertCircle className="w-24 h-24" />
              </div>
              <div className="relative z-10 flex items-start gap-4">
                <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-md">
                  <AlertCircle className="w-7 h-7" />
                </div>
                <div className="flex-1">
                  <h3 className="font-black text-lg uppercase tracking-tight">Atenção: Contrato em Risco</h3>
                  <p className="text-white/90 text-sm font-medium mt-1">
                    O contrato da empresa <span className="font-bold underline">{alert.name}</span> vence em apenas <span className="text-xl font-black">{alert.daysLeft}</span> dias!
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-xs font-bold bg-black/10 w-fit px-3 py-1.5 rounded-full backdrop-blur-sm">
                    VER DETALHES <ChevronRight className="w-3 h-3" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 flex flex-col justify-between h-32">
          <div className="p-2 bg-blue-50 rounded-xl text-blue-600 w-fit">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <p className="text-2xl font-black text-slate-800 leading-none">{stats.totalCompanies}</p>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Empresas</span>
          </div>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 flex flex-col justify-between h-32">
          <div className="p-2 bg-indigo-50 rounded-xl text-indigo-600 w-fit">
            <Truck className="w-5 h-5" />
          </div>
          <div>
            <p className="text-2xl font-black text-slate-800 leading-none">{stats.totalVehicles}</p>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Veículos</span>
          </div>
        </div>
      </div>

      {(stats.expiredCount > 0 || stats.warningCount > 0) && (
        <section className="space-y-4">
          <h2 className="text-lg font-bold flex items-center gap-2 px-1 text-slate-800">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            Central de Monitoramento
          </h2>

          <div className="space-y-3">
            {stats.alerts.expired.map((alert, idx) => (
              <div 
                key={`exp-${idx}`}
                onClick={() => onNavigateToCompany(alert.companyId)}
                className="bg-white p-4 rounded-2xl border-l-[6px] border-red-500 shadow-sm flex items-center justify-between active:scale-[0.98] transition-all cursor-pointer group hover:bg-red-50/20"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-red-100 p-2 rounded-xl text-red-600">
                    {getIcon(alert.type, alert.plate)}
                  </div>
                  <div>
                    <h3 className="font-bold text-red-600 text-[13px] uppercase tracking-tight">{alert.type}</h3>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      <span className="font-mono bg-slate-100 px-1 rounded font-bold">{alert.plate}</span> • {getCompanyName(alert)} • <span className="text-red-700 font-bold">Vencimento: {formatDate(alert.date)}</span>
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-red-400" />
              </div>
            ))}

            {stats.alerts.warning.map((alert, idx) => (
              <div 
                key={`war-${idx}`}
                onClick={() => onNavigateToCompany(alert.companyId)}
                className="bg-white p-4 rounded-2xl border-l-[6px] border-amber-500 shadow-sm flex items-center justify-between active:scale-[0.98] transition-all cursor-pointer group hover:bg-amber-50/20"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-amber-100 p-2 rounded-xl text-amber-600">
                     {getIcon(alert.type, alert.plate)}
                  </div>
                  <div>
                    <h3 className="font-bold text-amber-600 text-[13px] uppercase tracking-tight">{alert.type}</h3>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      <span className="font-mono bg-slate-100 px-1 rounded font-bold">{alert.plate}</span> • {getCompanyName(alert)} • <span className="text-amber-700 font-bold">Vencimento: {formatDate(alert.date)}</span>
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-amber-400" />
              </div>
            ))}
          </div>
        </section>
      )}

      {stats.totalCompanies === 0 && (
        <div className="bg-white p-10 rounded-[2.5rem] border border-dashed border-slate-300 text-center space-y-5 shadow-inner">
          <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto ring-8 ring-white">
            <ClipboardList className="w-10 h-10 text-slate-300" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-800">Pronto para começar?</h3>
            <p className="text-sm text-slate-400 mt-2 px-4">Cadastre sua primeira empresa para gerenciar contratos e frotas de forma inteligente.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
