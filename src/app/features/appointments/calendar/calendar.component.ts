import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { Table, TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { AvatarModule } from 'primeng/avatar';
import { InputTextModule } from 'primeng/inputtext';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { ProgressBarModule } from 'primeng/progressbar';

@Component({
  selector: 'app-calendar',
  standalone: true,
  imports: [
    CommonModule,
    HttpClientModule,
    CardModule,
    ButtonModule,
    TableModule,
    TagModule,
    AvatarModule,
    InputTextModule,
    IconFieldModule,
    InputIconModule,
    ProgressBarModule,
  ],
  templateUrl: './calendar.component.html',
  styleUrls: ['./calendar.component.scss'],
})
export class CalendarComponent implements OnInit {
  @ViewChild('dt1') dt1!: Table;
  appointments: any[] = [];
  doctors: any[] = [];
  selectedDate: Date = new Date();
  selectedDoctor: any = null;

  constructor(private http: HttpClient) {}

  onGlobalFilter(event: Event) {
    const input = event.target as HTMLInputElement;
    this.dt1.filterGlobal(input.value, 'contains');
  }

  ngOnInit() {
    this.doctors = [
      {
        name: 'Dr. Sarah Connor',
        specialty: 'Cardiologist',
        status: 'Available',
        image:
          'https://ui-avatars.com/api/?name=Sarah+Connor&background=10b981&color=fff',
        load: 40,
      },
      {
        id: 3,
        name: 'Dr. James Howlett',
        specialty: 'Neurologist',
        status: 'Available',
        image:
          'https://ui-avatars.com/api/?name=James+Howlett&background=6366f1&color=fff',
        load: 65,
      },
      {
        id: 4,
        name: 'Dr. Jean Grey',
        specialty: 'Pediatrician',
        status: 'On Leave',
        image:
          'https://ui-avatars.com/api/?name=Jean+Grey&background=f43f5e&color=fff',
        load: 0,
      },
    ];
    this.loadAppointments();
  }

  loadAppointments() {
    this.http.get<any[]>('data/appointments.json').subscribe((data) => {
      this.appointments = data;
    });
  }

  getStatusSeverity(
    status: string,
  ): 'success' | 'secondary' | 'info' | 'warn' | 'danger' {
    switch (status) {
      case 'Completed':
        return 'success';
      case 'In Progress':
        return 'warn';
      case 'Scheduled':
        return 'secondary';
      default:
        return 'secondary';
    }
  }

  getTypeSeverity(
    type: string,
  ): 'success' | 'secondary' | 'info' | 'warn' | 'danger' {
    switch (type) {
      case 'Emergency':
        return 'danger';
      case 'Consultation':
        return 'secondary';
      case 'Follow-up':
        return 'success';
      default:
        return 'secondary';
    }
  }
}
