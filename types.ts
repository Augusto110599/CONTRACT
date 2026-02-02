
export interface Company {
  id: string;
  name: string;
  contractNumber: string;
  service: string;
  createdAt: string;
  contractStartDate: string;
  contractExpirationDate: string;
  ordinanceNumber: string;
  commitmentNumber: string;
  contractValue: number;
  contractValueType: 'global' | 'mensal' | 'diária';
}

export interface Vehicle {
  id: string;
  companyId: string;
  plate: string;
  detranInspectionDate: string;
  demutranInspectionDate: string;
  driverName: string;
  driverLicenseExpiration: string;
  manufacturingYear: number;
  specifications: string;
  insuranceExpiration: string;
  chronographExpiration: string;
  maxAgeYears: number; // New field: specific age limit for this vehicle/contract
}

export interface AlertSettings {
  contractWarning: number;
  contractCritical: number;
  detranInspection: number;
  demutranInspection: number;
  driverLicense: number;
  insurance: number;
  chronograph: number;
  vehicleAgeLimit: number; // Global fallback max age in years
  vehicleAgeWarning: number; // Days before the year ends when it hits the limit
}

export type ViewState = 'dashboard' | 'companies' | 'vehicles-list' | 'company-detail' | 'add-company' | 'add-vehicle' | 'settings';

export interface AppState {
  companies: Company[];
  vehicles: Vehicle[];
  settings: AlertSettings;
  currentView: ViewState;
  selectedCompanyId: string | null;
}
