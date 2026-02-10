export interface PatientVitals {
  heartRate: number;
  bloodPressure: string;
  temp: string;
}

export interface Patient {
  id: number;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  admissionDate: string;
  ward: string;
  bed: string;
  status: 'Critical' | 'Unstable' | 'Stable' | 'Recovering';
  reason: string;
  doctor: string;
  vitals?: PatientVitals;
}
