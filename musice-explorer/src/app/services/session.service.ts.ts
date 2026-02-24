import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SessionService {
  private user: any = null;

  // simulate login
  login(username: string, email: string) {
    this.user = { username, email };
  }

  logout() {
    this.user = null;
  }

  getUser() {
    return this.user;
  }

  isLoggedIn(): boolean {
    return this.user !== null;
  }
}
