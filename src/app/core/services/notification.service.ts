import { Injectable } from '@angular/core';

export interface Alert {
  id: number;
  type: 'Medical' | 'Task' | 'System';
  severity: 'high' | 'medium' | 'low';
  message: string;
  time: string;
  patientId?: string;
  actionRequired: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  private alerts: Alert[] = [
    {
      id: 1,
      type: 'Medical',
      severity: 'high',
      message: 'Critical Vitals Alert: Patient John Doe (ICU-01) - HR 140bpm',
      time: '2 mins ago',
      patientId: 'P-1002',
      actionRequired: true,
    },
    {
      id: 2,
      type: 'Task',
      severity: 'medium',
      message: 'Discharge Summary Review pending for Jane Smith',
      time: '15 mins ago',
      patientId: 'P-1021',
      actionRequired: true,
    },
    {
      id: 3,
      type: 'System',
      severity: 'low',
      message: 'Lab Results available for Robert Paulson',
      time: '1 hour ago',
      patientId: 'P-1045',
      actionRequired: false,
    },
    {
      id: 4,
      type: 'Task',
      severity: 'medium',
      message: 'Medication Administration overdue: Bed 204',
      time: '5 mins ago',
      patientId: 'P-1056',
      actionRequired: true,
    },
  ];

  getAlerts() {
    return this.alerts;
  }
}
