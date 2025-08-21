import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  userId = '';
  password = '';
  role = 'General User';

  constructor(private auth: AuthService, private router: Router) { }

  onLogin() {
    let val = {
      userId: this.userId,
      password: this.password,
      // role: this.role
    }
    this.auth.login(val ).subscribe((res: any) => {
      const token = res?.data?.token;
      if (token) {
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(res?.data?.user));
        this.router.navigate(['/dashboard'])
      }
    },(err:any)=>{
      alert(err.error?.message || 'Login failed');
    });
  }
}
