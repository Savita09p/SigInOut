import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButton, MatButtonModule } from '@angular/material/button';
import { MatCard, MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input'
import { LogInModel } from '../../model/logInmodel';
import { CommonModule } from '@angular/common';
import { MasterService } from '../../service/master.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-log-in',
  standalone: true,
  imports: [MatCardModule,MatInputModule,MatButtonModule,FormsModule,CommonModule,RouterLink],
  templateUrl: './log-in.component.html',
  styleUrl: './log-in.component.css'
})
export class LogInComponent implements OnInit {
  _logInData : LogInModel ={
    UserName : '',
    Password : ''
  }
  constructor(private service:MasterService,private router : Router){

  }

  ngOnInit(): void {
    localStorage.clear();
  }
  ProceedLogIn(form : any){
    if(form.valid){
      // console.log(this._logInData);
      this.service.ProceedlogIn(this._logInData).subscribe(item => {
        let _resp = item;
        if(_resp){
          localStorage.setItem('UserName',this._logInData.UserName)
          this.router.navigateByUrl('');
        }else{
          alert('Invalid credentials');
        }
      })
    }
    
  }

}
