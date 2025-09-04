import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';
import { loadDepartment } from './store/action';
import { selectDepartments, selectLoading } from './store/selector';
import { AsyncPipe } from '@angular/common';
import { Admin } from "./pages/admin/admin";

@Component({
  selector: 'app-root',
  imports: [AsyncPipe, Admin],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected title = 'learning-ngrx';

  private store = inject(Store);

  department$ = this.store.select(selectDepartments);
  loading$ = this.store.select(selectLoading);

  ngOnInit(): void {
    this.store.dispatch(loadDepartment());
  }

}
