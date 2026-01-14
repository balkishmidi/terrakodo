import { createReducer, on } from '@ngrx/store';
import { addTask, deleteTask, toggleTask, clearTasks, updateTask } from './tasks.actions';
import { Task } from '../task.model';

export interface TasksState {
  tasks: Task[];
}

const initialState: TasksState = {
  tasks: []
};

export const tasksReducer = createReducer(
  initialState,

  on(addTask, (state, { task }) => ({
    tasks: [...state.tasks, task]
  })),

  on(toggleTask, (state, { id }) => ({
    tasks: state.tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    )
  })),

  on(deleteTask, (state, { id }) => ({
    tasks: state.tasks.filter(t => t.id !== id)
  })),

    on(updateTask, (state, { task }) => ({
    tasks: state.tasks.map(t => t.id === task.id ? { ...task } : t)
  })),

  on(clearTasks, () => initialState)
);
