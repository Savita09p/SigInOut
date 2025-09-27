import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import {MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select'
import { RouterLink } from '@angular/router';
import { Role } from '../../model/logInmodel';
import { MatFormField, MatFormFieldModule } from '@angular/material/form-field';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule,MatCardModule,MatButtonModule,MatInputModule,
   MatCheckboxModule, MatRadioModule, MatSelectModule,RouterLink,MatFormFieldModule,MatFormField
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  Roles: Role[] = [
    {value: 'salesman', viewValue: 'salesman'},
    {value: 'supervisor', viewValue: 'supervisor'},
    {value: 'manager', viewValue: 'manager'},
  ];
  constructor(){

  }
  registerForm = new FormGroup({
    // UserName : new FormControl({value: '', disabled: true},Validators.required),
    UserName : new FormControl('',Validators.required),
    name : new FormControl('',Validators.compose([Validators.required,Validators.minLength(5)])),
    email : new FormControl('',Validators.compose([Validators.email,Validators.required]))
  })
  ProceedReister(){
    // if(this.registerForm.valid){
    //   console.log(this.registerForm.value)
    // }

    // this.registerForm.setValue({UserName:'admin',name : 'User'})
    
  }
}
