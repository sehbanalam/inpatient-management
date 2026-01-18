import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { Table, TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { InputTextModule } from 'primeng/inputtext';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { TabsModule } from 'primeng/tabs'; // Updated for PrimeNG 18+

@Component({
  selector: 'app-pharmacy',
  standalone: true,
  imports: [
    CommonModule,
    CardModule,
    TableModule,
    ButtonModule,
    TagModule,
    InputTextModule,
    IconFieldModule,
    InputIconModule,
  ],
  templateUrl: './pharmacy.component.html',
  styleUrls: ['./pharmacy.component.scss'],
})
export class PharmacyComponent implements OnInit {
  @ViewChild('dt1') dt1!: Table;
  inventory: any[] = [];

  onGlobalFilter(event: Event) {
    const input = event.target as HTMLInputElement;
    this.dt1.filterGlobal(input.value, 'contains');
  }

  ngOnInit() {
    this.inventory = [
      {
        name: 'Paracetamol 500mg',
        genericName: 'Acetaminophen',
        category: 'Analgesic',
        stock: 1250,
        price: 1.5,
        expiry: '2026-12',
        status: 'In Stock',
      },
      {
        name: 'Augmentin 625mg',
        genericName: 'Amoxicillin + Clav',
        category: 'Antibiotic',
        stock: 45,
        price: 12.0,
        expiry: '2025-06',
        status: 'Low Stock',
      },
      {
        name: 'Lantus Solostar',
        genericName: 'Insulin Glargine',
        category: 'Diabetic',
        stock: 12,
        price: 450.0,
        expiry: '2025-08',
        status: 'Critical',
      },
      {
        name: 'Glycomet 500mg',
        genericName: 'Metformin',
        category: 'Diabetic',
        stock: 800,
        price: 2.5,
        expiry: '2027-01',
        status: 'In Stock',
      },
      {
        name: 'Atorva 10mg',
        genericName: 'Atorvastatin',
        category: 'Cardiac',
        stock: 600,
        price: 8.0,
        expiry: '2026-04',
        status: 'In Stock',
      },
      {
        name: 'Pantocid 40mg',
        genericName: 'Pantoprazole',
        category: 'Gastro',
        stock: 320,
        price: 9.5,
        expiry: '2026-11',
        status: 'In Stock',
      },
      {
        name: 'Dolo 650mg',
        genericName: 'Paracetamol',
        category: 'Analgesic',
        stock: 5000,
        price: 2.0,
        expiry: '2026-09',
        status: 'In Stock',
      },
      {
        name: 'Azithral 500mg',
        genericName: 'Azithromycin',
        category: 'Antibiotic',
        stock: 85,
        price: 18.0,
        expiry: '2025-12',
        status: 'In Stock',
      },
    ];
  }

  getStockSeverity(status: string) {
    if (status === 'Critical') return 'danger';
    if (status === 'Low Stock') return 'warn';
    return 'success';
  }
}
