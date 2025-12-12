import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { User } from '../models';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = 'http://172.16.130.108:3000/api/auth';
  private currentUserSubject = new BehaviorSubject<User | null>(null); // Guarda el último valor asignado
  private tokenKey = 'auth_token'; // Nombre para localStorage

  currentUser$ = this.currentUserSubject.asObservable(); // Expone un observable para poder escuchar los cambios con next() y error()

  constructor(private http: HttpClient) {
    this.loadUserFromStorage();
  }

  // Carga el usuario en caso de estar con la sesión iniciada
  private loadUserFromStorage(): void {
    const token = localStorage.getItem(this.tokenKey);
    const user = localStorage.getItem('current_user');
    if (token && user) {
      this.currentUserSubject.next(JSON.parse(user));
    }
  }

  // register(data: RegisterRequest): Observable<AuthResponse>{
  //   return 
  // }
}
