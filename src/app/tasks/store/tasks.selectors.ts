//access the store
import { createFeatureSelector, createSelector } from '@ngrx/store';
import { TasksState } from './tasks.reducer';
import { selectUserEmail } from '../../auth/store/auth.selectors';

export const selectTasksState =
  createFeatureSelector<TasksState>('tasks');

export const selectUserTasks = createSelector(
  selectTasksState,
  selectUserEmail,
  (state, email) =>
    state.tasks.filter(task => task.userEmail === email)
);
