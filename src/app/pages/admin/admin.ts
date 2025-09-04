import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectDepartments } from '../../store/selector';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-admin',
  imports: [AsyncPipe],
  templateUrl: './admin.html',
  styleUrl: './admin.css'
})
export class Admin {
  private store = inject(Store);
department$ = this.store.select(selectDepartments);
}
