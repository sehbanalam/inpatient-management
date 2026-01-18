import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { CardModule } from 'primeng/card';
import { Table, TableModule } from 'primeng/table';
import { ChartModule } from 'primeng/chart';
import { ProgressBarModule } from 'primeng/progressbar';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-ward-management',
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
  templateUrl: './ward-management.component.html',
  styleUrls: ['./ward-management.component.scss'],
})
export class WardManagementComponent implements OnInit {
  @ViewChild('dt1') dt1!: Table;
  wards: any[] = [];

  onGlobalFilter(event: Event) {
    const input = event.target as HTMLInputElement;
    this.dt1.filterGlobal(input.value, 'contains');
  }

  ngOnInit() {
    this.wards = [
      {
        name: 'ICU - A',
        type: 'Critical Care',
        floor: 1,
        totalBeds: 20,
        occupiedBeds: 18,
        status: 'Full',
      },
      {
        name: 'General Ward - Mate',
        type: 'General',
        floor: 2,
        totalBeds: 40,
        occupiedBeds: 35,
        status: 'Active',
      },
      {
        name: 'Pediatrics',
        type: 'Specialized',
        floor: 3,
        totalBeds: 30,
        occupiedBeds: 12,
        status: 'Active',
      },
      {
        name: 'Surgical Recovery',
        type: 'Post-Op',
        floor: 1,
        totalBeds: 15,
        occupiedBeds: 8,
        status: 'Active',
      },
      {
        name: 'Private Suites',
        type: 'Premium',
        floor: 4,
        totalBeds: 10,
        occupiedBeds: 9,
        status: 'High Demand',
      },
    ];
  }

  getUtilization(ward: any): number {
    return Math.round((ward.occupiedBeds / ward.totalBeds) * 100);
  }

  getUtilColor(ward: any): string {
    const util = this.getUtilization(ward);
    if (util > 90) return '#ef4444';
    if (util > 75) return '#f97316';
    return '#22c55e';
  }

  getStatusSeverity(
    status: string,
  ): 'success' | 'info' | 'warn' | 'danger' | undefined {
    switch (status) {
      case 'Active':
        return 'success';
      case 'Full':
        return 'danger';
      case 'High Demand':
        return 'warn';
      default:
        return 'info';
    }
  }
}
