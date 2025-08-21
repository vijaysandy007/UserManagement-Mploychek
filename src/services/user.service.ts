import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BaseUrl } from '../constants/Url';
import { Constants } from '../constants/constant';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor( private http: HttpClient) { }

  getAllUsers(){
    return this.http.get<any[]>(BaseUrl.url+Constants.getAllUsers);
  }

  getRecords() {
    return this.http.get<any[]>(BaseUrl.url + Constants.records);
  }

  creaeUser(user: any) {
    return this.http.post(BaseUrl.url+'/api/users', user);
  }

  deleteUser(userId: string) {
    return this.http.delete(BaseUrl.url + '/api/users/' + userId);
  }
}
