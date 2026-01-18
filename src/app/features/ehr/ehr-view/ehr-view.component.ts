import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { CardModule } from 'primeng/card';
import { DividerModule } from 'primeng/divider';
import { TagModule } from 'primeng/tag';
import { Table, TableModule } from 'primeng/table';
import { ProgressBarModule } from 'primeng/progressbar';
import { ButtonModule } from 'primeng/button';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-ehr-view',
  standalone: true,
  imports: [
    CommonModule,
    CardModule,
    TableModule,
    TagModule,
    ProgressBarModule,
    ButtonModule,
    IconFieldModule,
    InputIconModule,
    InputTextModule,
  ],
  templateUrl: './ehr-view.component.html',
  styleUrls: ['./ehr-view.component.scss'],
})
export class EhrViewComponent implements OnInit {
  @ViewChild('dt1') dt1!: Table;
  records: any[] = [];

  constructor(private route: ActivatedRoute) {}

  onGlobalFilter(event: Event) {
    const input = event.target as HTMLInputElement;
    this.dt1.filterGlobal(input.value, 'contains');
  }

  ngOnInit() {
    this.records = [
      {
        id: 'EHR-001',
        patientName: 'Rahul Sharma',
        patientId: 'PAT-1029',
        date: '2024-03-24',
        type: 'Lab Report',
        details: 'Complete Blood Count (CBC) - Abnormal',
        doctor: 'Dr. A. Gupta',
      },
      {
        id: 'EHR-002',
        patientName: 'Priya Singh',
        patientId: 'PAT-1033',
        date: '2024-03-23',
        type: 'Prescription',
        details: 'Amoxicillin 500mg, Paracetamol',
        doctor: 'Dr. S. Kulkarni',
      },
      {
        id: 'EHR-003',
        patientName: 'Amit Verma',
        patientId: 'PAT-1045',
        date: '2024-03-22',
        type: 'Diagnosis',
        details: 'Acute Bronchitis',
        doctor: 'Dr. R. Mehta',
      },
      {
        id: 'EHR-004',
        patientName: 'Sneha Patel',
        patientId: 'PAT-1056',
        date: '2024-03-21',
        type: 'Surgery',
        details: 'Appendectomy (Laparoscopic)',
        doctor: 'Dr. V. Deshmukh',
      },
    ];
  }

  getTypeSeverity(
    type: string,
  ): 'success' | 'info' | 'warn' | 'danger' | 'secondary' | undefined {
    switch (type) {
      case 'Lab Report':
        return 'warn';
      case 'Prescription':
        return 'secondary';
      case 'Diagnosis':
        return 'success';
      case 'Surgery':
        return 'danger';
      default:
        return 'secondary';
    }
  }
}
