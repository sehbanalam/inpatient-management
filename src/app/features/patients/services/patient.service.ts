import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { Patient } from '../../../core/models/patient.model';

@Injectable({
  providedIn: 'root',
})
export class PatientService {
  private patientsSubject = new BehaviorSubject<Patient[]>([]);
  public patients$ = this.patientsSubject.asObservable();
  private loaded = false;

  constructor(private http: HttpClient) {}

  loadPatients(): void {
    if (this.loaded) return;

    this.http
      .get<Patient[]>('data/patients.json')
      .pipe(
        tap((patients) => {
          this.patientsSubject.next(patients);
          this.loaded = true;
        }),
        catchError((error) => {
          console.error('Error loading patients', error);
          return of([]);
        }),
      )
      .subscribe();
  }

  getPatients(): Observable<Patient[]> {
    if (!this.loaded) {
      this.loadPatients();
    }
    return this.patients$;
  }

  addPatient(patient: Patient): void {
    const currentPatients = this.patientsSubject.value;
    // Generate a simple ID if not provided
    if (!patient.id) {
      patient.id = Math.max(...currentPatients.map((p) => p.id), 0) + 1;
    }
    const updatedPatients = [...currentPatients, patient];
    this.patientsSubject.next(updatedPatients);
  }
}
