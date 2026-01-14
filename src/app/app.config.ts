import { ApplicationConfig, importProvidersFrom, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { provideStore } from '@ngrx/store';

import { routes } from './app.routes';
import { authReducer } from './auth/store/auth.reducer';
import { tasksReducer } from './tasks/store/tasks.reducer';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideHttpClient(), // HttpClient globally
    provideRouter(routes), // router
    provideStore({        // NgRx store with reducers
      auth: authReducer,
      tasks: tasksReducer
    }),
    importProvidersFrom(FormsModule, ReactiveFormsModule) // ✅ forms support
  ]
};
