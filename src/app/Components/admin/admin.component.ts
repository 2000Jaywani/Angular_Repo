import { AfterViewInit, Component, OnDestroy, OnInit } from '@angular/core';

@Component({
  selector: 'app-admin',
  imports: [],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent implements OnInit ,AfterViewInit , OnDestroy {

  constructor(){
    console.log("constractor in Admin .ts file")
    //proper initialization
  }

  ngOnInit(): void {
      console.log("Onit");
    //api call
    //suscription  
  }

  ngAfterViewInit(): void {
      console.log('afterInit');
  }

  ngOnDestroy(): void {
      console.log('Destroy');
      
  }
}
