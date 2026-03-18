import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.component.html',
  styleUrl: './data-binding.component.css'
})
export class DataBindingComponent {

  courseName : string ='Angular 20';

  currentDate : Date =new Date();

  rollNo : number=2222;
  isActive : boolean=false;
  minTestLength =12;

  constructor (){
    console.log(this.courseName);
    
    this.courseName='Angular 20 Tutorial';
    console.log(this.courseName);
    
  }


  showAlert(){
    alert("Welcome to Alert");
    
  }

  onChangeCity(){
    alert("City Changed...")
  }

  mouseEnter(){
    console.log("mouse enter");
    
  }
}
