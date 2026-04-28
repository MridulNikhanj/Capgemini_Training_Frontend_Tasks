import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class DatashareService {
  getMsg(){
    return 'hello service';
  }
  dataService: string = "hello inject method";

  user = {
    name: 'Mridul',
    age: 22,
    city: 'Delhi'
  };
}
