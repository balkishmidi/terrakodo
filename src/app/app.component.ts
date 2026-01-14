import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

import { selectIsLoggedIn } from './auth/store/auth.selectors';
import { logout } from './auth/store/auth.actions';
import { clearTasks } from './tasks/store/tasks.actions';

import { LoginComponent } from './auth/login/login.component';
import { TaskFormComponent } from './tasks/task-form/task-form.component';
import { TasksComponent } from './tasks/tasks-list/tasks.component';
import { CommonModule } from '@angular/common';
import { Task } from './tasks/task.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    CommonModule,
    LoginComponent,
    TaskFormComponent,
    TasksComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {

  title = 'terrakodo-frontend';
  isLoggedIn$!: Observable<boolean>;

  // ✅ New property to hold the task being edited
  taskToEdit?: Task;

  constructor(private store: Store) {}

  ngOnInit(): void {
    this.isLoggedIn$ = this.store.select(selectIsLoggedIn);
  }

  logout() {
    this.store.dispatch(logout());
    this.store.dispatch(clearTasks());
  }

  // ✅ New method to receive the task from TasksComponent
  onEditTask(task: Task) {
    this.taskToEdit = task;
  }
}
