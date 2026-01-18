import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { Table, TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-billing-summary',
  standalone: true,
  imports: [
    CommonModule,
    CardModule,
    TableModule,
    ButtonModule,
    TagModule,
    IconFieldModule,
    InputIconModule,
    InputTextModule,
  ],
  templateUrl: './billing-summary.component.html',
  styleUrls: ['./billing-summary.component.scss'],
})
export class BillingSummaryComponent implements OnInit {
  @ViewChild('dt1') dt1!: Table;
  bills: any[] = [];

  onGlobalFilter(event: Event) {
    const input = event.target as HTMLInputElement;
    this.dt1.filterGlobal(input.value, 'contains');
  }

  ngOnInit() {
    this.bills = [
      {
        id: 'INV-2024-001',
        patientName: 'Rahul Sharma',
        patientId: 'PAT-1029',
        date: '2024-03-20',
        type: 'Insurance',
        amount: 45000,
        status: 'Paid',
        insurance: 'HDFC Ergo',
      },
      {
        id: 'INV-2024-002',
        patientName: 'Priya Singh',
        patientId: 'PAT-1033',
        date: '2024-03-21',
        type: 'Cash',
        amount: 12500,
        status: 'Pending',
        insurance: '-',
      },
      {
        id: 'INV-2024-003',
        patientName: 'Amit Verma',
        patientId: 'PAT-1045',
        date: '2024-03-22',
        type: 'TPA',
        amount: 82000,
        status: 'Processing',
        insurance: 'Star Health',
      },
    ];
  }

  getStatusSeverity(
    status: string,
  ): 'success' | 'info' | 'warn' | 'danger' | 'secondary' | undefined {
    switch (status.toLowerCase()) {
      case 'paid':
        return 'success';
      case 'pending':
        return 'warn';
      case 'processing':
        return 'secondary';
      case 'rejected':
        return 'danger';
      default:
        return 'secondary';
    }
  }
}
