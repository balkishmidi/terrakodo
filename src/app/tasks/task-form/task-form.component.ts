import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { selectUserEmail } from '../../auth/store/auth.selectors';
import { addTask } from '../store/tasks.actions';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.css'
})
export class TaskFormComponent implements OnInit {

  form!: FormGroup;
  userEmail = '';

  constructor(
    private fb: FormBuilder,
    private store: Store
  ) {}

  ngOnInit(): void {
    // ✅ fb is initialized here
    this.form = this.fb.group({
      title: ['', Validators.required],
      description: [''],
      priority: [1, Validators.required],
      dueDate: ['', Validators.required]
    });

    this.store.select(selectUserEmail).subscribe(email => {
      this.userEmail = email || '';
    });
  }

  submit() {
    if (this.form.valid) {
      this.store.dispatch(addTask({
        task: {
          id: Date.now(),
          completed: false,
          userEmail: this.userEmail,
          ...this.form.value
        }
      }));
      this.form.reset({ priority: 1 });
    }
  }
    getPriorityClass(): string {
    const priority = this.form.get('priority')?.value || 1;
    if (priority >= 4) return 'priority-high';
    if (priority >= 2) return 'priority-medium';
    return 'priority-low';
  }

  getPriorityLabel(): string {
    const priority = this.form.get('priority')?.value || 1;
    if (priority >= 4) return '🔥 Urgente';
    if (priority >= 2) return '⚠️ Moyenne';
    return '✅ Faible';
  }
}