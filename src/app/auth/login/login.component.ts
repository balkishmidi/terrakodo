import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { login } from '../store/auth.actions';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  email = '';

  constructor(private store: Store) {}

  login() {
    if (this.email) {
      this.store.dispatch(login({ email: this.email }));
    }
  }
}
