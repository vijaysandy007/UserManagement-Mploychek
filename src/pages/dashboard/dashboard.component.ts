import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { UserService } from '../../services/user.service';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  user: any;
  records: any[] = [];
  users: any[] = [];
  loading = true;
  createUserForm!: FormGroup;

  constructor(private auth: AuthService, private userService: UserService,
    private fb: FormBuilder
  ) {

    this.createUserForm = this.fb.group({
      userId: ['', new FormControl('', [Validators.required])],
      name: ['', new FormControl('', [Validators.required])],
      password: ['', new FormControl('', [Validators.required])],
      role: ['User']
    });


  }

  getAllUsers() {
    if (this.user.role === 'Admin') {
      this.userService.getAllUsers().subscribe((res: any) => {
        this.users = res?.data || [];
        this.loading = false;
      })

    } else {
      this.userService.getRecords().subscribe((res: any) => {
        this.records = res?.data || [];
        this.loading = false;
      })

    }
  }

  ngOnInit() {
    this.user = this.auth.getUser();
    this.getAllUsers();

  }

  deleteUser(userId: string) {
    if (confirm('Are you sure you want to delete this user?')) {
      this.userService.deleteUser(userId).subscribe((res: any) => {
        alert(res?.message || 'User deleted successfully');
        this.getAllUsers();
      }, (err: any) => {
        alert(err.error?.message || 'Failed to delete user');
      });
    }
  }

  createUser() {

    let val = {
      userId: this.createUserForm.value.userId,
      name: this.createUserForm.value.name,
      password: this.createUserForm.value.password,
      role: this.createUserForm.value.role
    }
    this.userService.creaeUser(val).subscribe((res: any) => {
      alert(res?.message || 'User created successfully');
      this.getAllUsers();
      this.createUserForm.reset();
    }, (err: any) => {
      alert(err.error?.message || 'Failed to create user');
    });
  }

  logout() {
    this.auth.logout();
  }
}
