import { CommonModule } from '@angular/common';
import { Component, DoCheck } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-appmenu',
  standalone: true,
  imports: [RouterLink,MatToolbarModule,MatIconModule,MatButtonModule,MatButtonModule,CommonModule],
  templateUrl: './appmenu.component.html',
  styleUrl: './appmenu.component.css'
})
export class AppmenuComponent implements DoCheck {
  showmenu = false;
  constructor(private router : Router){

  }

  ngDoCheck(): void {
    let currentUrl = this.router.url;
    // console.log(currentUrl)
    if(currentUrl == '/logIn' || currentUrl=='/register'){
      this.showmenu = false
    }else {
      this.showmenu = true
    }
  }
}
