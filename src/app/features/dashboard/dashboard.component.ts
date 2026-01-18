import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { HttpClient } from '@angular/common/http';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ChartModule } from 'primeng/chart';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, CardModule, TableModule, TagModule, ChartModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {
  wards: any[] = [];
  alerts: any[] = [];

  revenueChartData: any;
  revenueChartOptions: any;

  departmentChartData: any;
  departmentChartOptions: any;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.initCharts();

    forkJoin({
      alerts: this.http.get<any[]>('data/alerts.json'),
      wards: this.http.get<any[]>('data/wards.json'),
    }).subscribe((data) => {
      this.alerts = data.alerts;
      this.wards = data.wards;
    });
  }

  initCharts() {
    const textColor = '#334155';
    const textColorSecondary = '#64748b';
    const surfaceBorder = '#e2e8f0';

    // Revenue & Admissions Combo Chart
    this.revenueChartData = {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      datasets: [
        {
          type: 'line',
          label: 'Revenue ($k)',
          borderColor: '#2563eb', // Blue-600
          borderWidth: 2,
          fill: false,
          tension: 0.4,
          data: [50, 25, 12, 48, 56, 76],
          yAxisID: 'y',
        },
        {
          type: 'bar',
          label: 'Admissions',
          backgroundColor: '#dbeafe', // Blue-100
          data: [21, 84, 24, 75, 37, 65],
          borderColor: 'white',
          borderWidth: 2,
          yAxisID: 'y1',
        },
      ],
    };

    this.revenueChartOptions = {
      maintainAspectRatio: false,
      aspectRatio: 0.6,
      plugins: {
        legend: {
          labels: {
            color: textColor,
          },
        },
      },
      scales: {
        x: {
          ticks: {
            color: textColorSecondary,
          },
          grid: {
            color: surfaceBorder,
            drawBorder: false,
          },
        },
        y: {
          type: 'linear',
          display: true,
          position: 'left',
          ticks: {
            color: textColorSecondary,
          },
          grid: {
            color: surfaceBorder,
            drawBorder: false,
          },
        },
        y1: {
          type: 'linear',
          display: true,
          position: 'right',
          ticks: {
            color: textColorSecondary,
          },
          grid: {
            drawOnChartArea: false,
            color: surfaceBorder,
          },
        },
      },
    };

    // Department Distribution Doughnut
    this.departmentChartData = {
      labels: ['Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics'],
      datasets: [
        {
          data: [300, 50, 100, 80],
          backgroundColor: [
            '#2563eb', // Blue-600
            '#3b82f6', // Blue-500
            '#60a5fa', // Blue-400
            '#93c5fd', // Blue-300
          ],
          hoverBackgroundColor: ['#1d4ed8', '#2563eb', '#3b82f6', '#60a5fa'],
        },
      ],
    };

    this.departmentChartOptions = {
      plugins: {
        legend: {
          labels: {
            usePointStyle: true,
            color: textColor,
          },
          position: 'bottom',
        },
      },
    };
  }

  getUtilization(ward: any): number {
    return Math.round((ward.occupiedBeds / ward.totalBeds) * 100);
  }

  getUtilizationSeverity(
    ward: any,
  ): 'success' | 'secondary' | 'info' | 'warn' | 'danger' {
    const util = this.getUtilization(ward);
    if (util > 90) return 'danger';
    if (util > 75) return 'warn';
    return 'success';
  }
}
