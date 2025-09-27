import { AfterContentChecked, AfterContentInit, AfterViewChecked, AfterViewInit, Component, DoCheck, OnChanges, OnInit, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent implements OnChanges , OnInit ,DoCheck, AfterContentInit, AfterContentChecked,AfterViewInit,AfterViewChecked{
  ngAfterViewChecked(): void {
    console.log('ngAfterViewChecked')
  }
  ngAfterViewInit(): void {
    console.log('ngAfterViewInit')
  }
  ngAfterContentChecked(): void {
    console.log('ngAfterContentChecked')
  }
  ngAfterContentInit(): void {
    console.log('ngAfterContectInit')
  }
  ngDoCheck(): void {
    console.log('ngDoCheck')
  } //reduce perfornce application bcz it run on every change detection
 ngOnInit(): void {
   console.log('ngOnInit')
 }
  ngOnChanges(changes: SimpleChanges): void {
    console.log('ngOnChanges')
  }
}
