import { createAction, props } from '@ngrx/store';
import { Task } from '../task.model';

export const addTask = createAction(
  '[Tasks] Add',
  props<{ task: Task }>()
);

export const deleteTask = createAction(
  '[Tasks] Delete',
  props<{ id: number }>()
);

export const toggleTask = createAction(
  '[Tasks] Toggle',
  props<{ id: number }>()
);

export const updateTask = createAction(
  '[Tasks] Update Task',
  props<{ task: Task }>()
);

export const clearTasks = createAction('[Tasks] Clear');
