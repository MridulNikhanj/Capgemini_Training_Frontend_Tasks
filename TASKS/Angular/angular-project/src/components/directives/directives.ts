import { CommonModule} from '@angular/common';
import { Component } from '@angular/core';


interface User{
  name:string;
  age:number;
  city:string;
  isMarried:boolean
}


@Component({
  selector: 'app-directives',
  imports: [CommonModule],
  templateUrl: './directives.html',
  styleUrl: './directives.css',
})
export class Directives {
  className: string = "paraClass"

  toggleFunction(){
    this.className="SecondClass"
  }


  isLogged:boolean=true;



  isActive: boolean=true;
  isDisabled: boolean=true;

  handlePara(){
    this.isLogged=!this.isLogged
  }

  para:boolean=false





  userData:User[]=[
    // {name:"abc", age:20, city:"xyz", isMarried:true},
    // {name:"abc", age:20, city:"xyz", isMarried:true},
    // {name:"abc", age:20, city:"xyz", isMarried:true},
    // {name:"abc", age:20, city:"xyz", isMarried:true}
]


apiStatus="success";

}
