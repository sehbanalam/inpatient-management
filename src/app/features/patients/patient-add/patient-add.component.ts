import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { CardModule } from 'primeng/card';
import { DropdownModule } from 'primeng/dropdown';
import { CalendarModule } from 'primeng/calendar';
import { InputNumberModule } from 'primeng/inputnumber';
import { TextareaModule } from 'primeng/textarea';
import { PatientService } from '../services/patient.service';
import { Patient } from '../../../core/models/patient.model';

@Component({
  selector: 'app-patient-add',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    ButtonModule,
    InputTextModule,
    CardModule,
    DropdownModule,
    CalendarModule,
    InputNumberModule,
    TextareaModule,
  ],
  templateUrl: './patient-add.component.html',
  styleUrls: ['./patient-add.component.scss'],
})
export class PatientAddComponent {
  patientForm: FormGroup;

  genderOptions = [
    { label: 'Male', value: 'Male' },
    { label: 'Female', value: 'Female' },
    { label: 'Other', value: 'Other' },
  ];

  statusOptions = [
    { label: 'Critical', value: 'Critical' },
    { label: 'Unstable', value: 'Unstable' },
    { label: 'Stable', value: 'Stable' },
    { label: 'Recovering', value: 'Recovering' },
  ];

  constructor(
    private fb: FormBuilder,
    private patientService: PatientService,
    private router: Router,
  ) {
    this.patientForm = this.fb.group({
      name: ['', Validators.required],
      age: [null, [Validators.required, Validators.min(0)]],
      gender: [null, Validators.required],
      admissionDate: [new Date(), Validators.required],
      ward: ['', Validators.required],
      bed: ['', Validators.required],
      status: [null, Validators.required],
      reason: ['', Validators.required],
      doctor: ['', Validators.required],
      vitals: this.fb.group({
        heartRate: [null, Validators.required],
        bloodPressure: ['', Validators.required],
        temp: ['', Validators.required],
      }),
    });
  }

  onSubmit() {
    if (this.patientForm.valid) {
      const formValue = this.patientForm.value;

      const newPatient: Patient = {
        id: 0, // Service handles ID generation
        name: formValue.name,
        age: formValue.age,
        gender: formValue.gender,
        admissionDate: this.formatDate(formValue.admissionDate),
        ward: formValue.ward,
        bed: formValue.bed,
        status: formValue.status,
        reason: formValue.reason,
        doctor: formValue.doctor,
        vitals: {
          heartRate: formValue.vitals.heartRate,
          bloodPressure: formValue.vitals.bloodPressure,
          temp: formValue.vitals.temp,
        },
      };

      this.patientService.addPatient(newPatient);
      this.router.navigate(['/patients']);
    } else {
      this.patientForm.markAllAsTouched();
    }
  }

  formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }

  onCancel() {
    this.router.navigate(['/patients']);
  }
}
