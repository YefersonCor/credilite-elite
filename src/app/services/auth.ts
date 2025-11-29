import { Injectable } from '@angular/core';

export interface User {
  email: string;
  name: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private USERS_KEY = 'credit_users';
  private SESSION_KEY = 'credit_session';

  constructor() {}

  private getUsers(): User[] {
    const data = localStorage.getItem(this.USERS_KEY);
    return data ? JSON.parse(data) : [];
  }

  private saveUsers(users: User[]) {
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
  }

  register(user: User): string | null {
    const users = this.getUsers();

    if (users.some(u => u.email === user.email)) {
      return 'Este correo ya está registrado.';
    }

    users.push(user);
    this.saveUsers(users);

    // 🔥 Guardar sesión unificada
    localStorage.setItem(this.SESSION_KEY, JSON.stringify(user));
    localStorage.setItem('userEmail', user.email);
    localStorage.setItem('userName', user.name);

    return null;
  }

  login(email: string, password: string): string | null {
    const users = this.getUsers();
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
      return 'Correo o contraseña incorrectos.';
    }

    // 🔥 Guardar sesión unificada
    localStorage.setItem(this.SESSION_KEY, JSON.stringify(user));
    localStorage.setItem('userEmail', user.email);
    localStorage.setItem('userName', user.name);

    return null;
  }

  getSession(): User | null {
    const data = localStorage.getItem(this.SESSION_KEY);
    return data ? JSON.parse(data) : null;
  }

  logout() {
    // 🔥 BORRAR TODO LO QUE LA APP USA COMO SESIÓN
    localStorage.removeItem(this.SESSION_KEY);
    localStorage.removeItem('session');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
  }
}
