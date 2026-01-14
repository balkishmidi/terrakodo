import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';

import { selectUserTasks } from '../store/tasks.selectors';
import { deleteTask, toggleTask } from '../store/tasks.actions';
import { Task } from '../task.model';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css'
})
export class TasksComponent implements OnInit {
  @Output() editTask = new EventEmitter<Task>();

  tasks$!: Observable<Task[]>;
  private allTasks: Task[] = [];

  constructor(private store: Store) {}

  ngOnInit(): void {
    this.tasks$ = this.store.select(selectUserTasks);
    
    this.tasks$.subscribe(tasks => {
      this.allTasks = tasks;
    });
  }

  toggle(id: number) {
    this.store.dispatch(toggleTask({ id }));
  }

  edit(task: Task) {
    this.editTask.emit(task);
  }

  delete(id: number) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?')) {
      this.store.dispatch(deleteTask({ id }));
    }
  }

  // Helper methods for template
  getPendingTasks(): Task[] {
    return this.allTasks.filter(task => !task.completed);
  }

  getCompletedTasks(): Task[] {
    return this.allTasks.filter(task => task.completed);
  }

  getPendingCount(): number {
    return this.getPendingTasks().length;
  }

  getCompletedCount(): number {
    return this.getCompletedTasks().length;
  }

  getPriorityClass(priority: number): string {
    if (priority >= 4) return 'priority-high';
    if (priority >= 2) return 'priority-medium';
    return 'priority-low';
  }

  getPriorityIcon(priority: number): string {
    if (priority >= 4) return '🔥';
    if (priority >= 2) return '⚠️';
    return '✅';
  }
}
