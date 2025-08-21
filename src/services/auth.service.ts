import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BaseUrl } from '../constants/Url';
import { Constants } from '../constants/constant';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http: HttpClient, private router: Router) { }

  login(val: any) {
    return this.http.post(BaseUrl.url + Constants.login, val);
  }
  getUser() {
    return JSON.parse(localStorage.getItem('user') || '{}');
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}
