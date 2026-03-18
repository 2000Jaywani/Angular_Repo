import { Component, signal } from '@angular/core';
import { FormsModule, ValueChangeEvent } from '@angular/forms';

@Component({
  selector: 'app-control-flow',
  standalone: true,  
  imports: [FormsModule],
  templateUrl: './control-flow.component.html',
  styleUrls: ['./control-flow.component.css']
})
export class ControlFlowComponent {

  selectedCaste: string = '';

  isStudentActive = signal<boolean>(true);

  changeStatus(value:boolean){
    this.isStudentActive.set(value)
  }

  cityList=["PUNE" , "MUMBAI" ,"SOLAPUR" , "KOLHAPPUR"]


  studentList=[
    {name:'AAA' , city:'PUNE 1' , status:true },
    {name:'BBB' , city:'PUNE 2' , status:false},
    {name:'CCC' , city:'PUNE 3' , status:true },
    {name:'DDD' , city:'PUNE 4' , status:false },
    {name:'EEE' , city:'PUNE 5' , status:true }

  ]


}



















