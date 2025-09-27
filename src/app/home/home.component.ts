import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatCardModule } from '@angular/material/card'
// import { HomeComponent } from './home/home.component';
import { CommonModule } from '@angular/common';
// import { ReversePipe } from './custom/reverse.pipe';
import { FormsModule } from '@angular/forms';
import { ReversePipe } from '../custom/reverse.pipe';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterOutlet, MatCardModule, CommonModule, ReversePipe,FormsModule],
  
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
   title = 'Angular 18';
  subtitle = 'Angular for bignners'
  //date pipe
  todaydate = new Date();
  //currency pipe
   salary = 1000;
   //json pipe
   _obj= {"name" : "SP"}

   //prop binding
  //  isdisabled = true;
   isdisabled = false ;

   //atrribute  directive
   _class= 'inactive';
   _color = 'orange';
   _font = '34';
  //for *ngIf--
  //  isshow=true;
  isshow= false;
  
  //for *ngFor
  ticketinfo=[
    {'id': 1,'name':'angular',color:'blue'},
    {'id':2 ,'name':'react',color:'red'},
    {'id':3 ,'name':'vuejs',color:'green'}
  ]

  //for *ngSwitch
  // _view ='home';
  _view='about';
  // _view='about1';

   // event binding
   changetitle(){
    this.title="Angular 18 full";
   }
   //ji value me input varati liht ahe tich mala title madhe update zali pahije tar
   updatetitle(event : any){
     this.title = event.target.value;
   }
}
