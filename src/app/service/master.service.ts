import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LogInModel, user } from '../model/logInmodel';

@Injectable({
  providedIn: 'root'
})
export class MasterService {

  constructor(private http:HttpClient) { }

  ProceedlogIn(_data : LogInModel){
    // http://localhost:3000/posts
    // return this.http.get<user>('http://localhost:3000/posts?id=' + _data.UserName + '&&password=' + _data.Password)
    return this.http.get<user>(`http://localhost:3000/posts?id=admin&&password=123`)
  }

  isLoggedIn(){
    return localStorage.getItem('UserName')!= null;
  }
}
