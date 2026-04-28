import { Component, EventEmitter, Input, Output } from '@angular/core';


interface User{
  name:string;
  age:number;
  city:string;
  isMarried:boolean
}

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.html',
  styleUrl: './child.css',
})
export class Child {

  @Input()
  parentData: string = "";

  @Input()
  parentData2: string[]=[];

@Input() 
parentData3!:{
  name: string;
  city: string;
}



@Output()
notify = new EventEmitter<string>();

sendData(){
  this.notify.emit("hello msg from child to parent");
}


// passing array to parent 

// @Output()
// notify2 = new EventEmitter<string[]>();

// sendData2(){
//   this.notify.emit(["abc","xyz","klm"]);
// }


}



