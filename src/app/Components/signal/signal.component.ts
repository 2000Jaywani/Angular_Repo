import { Component, Signal, signal } from '@angular/core';

@Component({
  selector: 'app-signal',
  imports: [],
  templateUrl: './signal.component.html',
  styleUrl: './signal.component.css'
})
export class SignalComponent {


  courseName: String ="Angular";
  angularVersion=signal("20");

  courseDuration=signal<String>('2 months'); 


  cityList=signal<String[]>(["PUNE","MUMBAI"]);


  studentObj=signal<any>({
  name:'JAY',
  city:'PUNE'
  })
  
  
  changeDuration(){
    this.courseName='course change';
  }


  addClick(cityName: string) {
  this.cityList.update(old => [...old, cityName]);
}


changeCity(){
  this.studentObj.update((oldObj: any)=>({
    ...oldObj,city:'THANE'
  }))

  this.studentObj.set({
    name:'AAA',
    city:'Mumbai'
  })
}



}
