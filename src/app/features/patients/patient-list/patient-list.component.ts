import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { Table, TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { TagModule } from 'primeng/tag';
import { CardModule } from 'primeng/card';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { ProgressBarModule } from 'primeng/progressbar';

@Component({
  selector: 'app-patient-list',
  standalone: true,
  imports: [
    CommonModule,
    TableModule,
    ButtonModule,
    InputTextModule,
    RouterModule,
    TagModule,
    CardModule,
    IconFieldModule,
    InputIconModule,
    ProgressBarModule,
  ],
  templateUrl: './patient-list.component.html',
  styleUrls: ['./patient-list.component.scss'],
})
export class PatientListComponent implements OnInit {
  patients: any[] = [];
  @ViewChild('dt1') dt1!: Table;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<any[]>('data/patients.json').subscribe((data) => {
      this.patients = data;
    });
  }

  onGlobalFilter(event: Event) {
    const input = event.target as HTMLInputElement;
    this.dt1.filterGlobal(input.value, 'contains');
  }

  getSeverity(
    status: string,
  ):
    | 'success'
    | 'secondary'
    | 'info'
    | 'warn'
    | 'danger'
    | 'contrast'
    | undefined {
    switch (status) {
      case 'Critical':
        return 'danger';
      case 'Unstable':
        return 'warn';
      case 'Stable':
        return 'success';
      case 'Recovering':
        return 'info';
      default:
        return 'secondary';
    }
  }
}
