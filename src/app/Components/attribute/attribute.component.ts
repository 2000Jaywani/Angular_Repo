import { NgClass, NgStyle } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-attribute',
  imports: [NgClass ,NgStyle],
  templateUrl: './attribute.component.html',
  styleUrl: './attribute.component.css'
})
export class AttributeComponent {



  studentList=[
    {name:'AAA' , city:'PUNE 1' , status:true },
    {name:'BBB' , city:'PUNE 2' , status:false},
    {name:'CCC' , city:'PUNE 3' , status:true },
    {name:'DDD' , city:'PUNE 4' , status:false },
    {name:'EEE' , city:'PUNE 5' , status:true }

  ]

  themeClass:string="bg-success";

  textColor='red';


  myCSS:any={
    'background-color':'blue',
    'color':'white',
    'font-size':'50px'
  }
}
