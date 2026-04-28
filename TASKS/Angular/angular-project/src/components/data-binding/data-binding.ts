import { Component, input } from '@angular/core';
import { FormsModule } from '@angular/forms';


// type Demo = {
//   userDemo: string;
//   userCity:string;
// }


@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css',
})
export class DataBinding {
//   user:Demo = {
//     userDemo:'abc',
//     userCity:'xyz'
//   }

//   imagePath: string = 'https://camo.githubusercontent.com/5e45bc648dba68520ce949a53690af6bcef2880f84a1d46cbb1636649afd6d84/68747470733a2f2f796176757a63656c696b65722e6769746875622e696f2f73616d706c652d696d616765732f696d6167652d313032312e6a7067';

//   h1hiding: boolean = true;

//   isLoggedIn: boolean = true;

//   className: string = 'success-text';

//   userName: string = ""

//   clickHandle(){
//     this.userName="teja"
//   }


  // inputdatavalue: string = "";
  // handleInput(val:Event){
  //   let inputData = val.target as HTMLInputElement;
  //   this.inputdatavalue=inputData.value;
  // }

  //  inputvalue1:string="Luffy"

  //  handleInputfuncval:Event){
  //   let inputData = val.target as HTMLInputElement;
  //   this.inputdatavalue=inputData.value;
  // }




// Two Way Data Binding



// inputvalue: string = '';
// textAreaVal: string = '';


//***************************** */

count: number = 0;

  increment() {
    this.count++;
  }

  decrement() {
    this.count--;
  }



  qty1: number = 0;
  qty2: number = 0;

  increment1() {
    this.qty1++;
  }

  decrement1() {
    if (this.qty1 > 0) {
      this.qty1--;
    }
  }

  increment2() {
    this.qty2++;
  }

  decrement2() {
    if (this.qty2 > 0) {
      this.qty2--;
    }
  }





}
