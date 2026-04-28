import { TitleCasePipe } from '@angular/common';
import { Component } from '@angular/core';
import { ReversePipePipe } from '../../customPipe/reverse-pipe-pipe';

interface User{
  name: string;
  age: number;
  city: string;
  dis: string;
  salary: number
}

@Component({
  selector: 'app-pipe-component',
  imports: [TitleCasePipe, ReversePipePipe],
  templateUrl: './pipe-component.html',
  styleUrl: './pipe-component.css',
})
export class PipeComponent {

  userData:User[]=[
    {name:"abc", age:20, city:"xyz", dis: "this is the dis", salary: 4000},
    {name:"abc", age:20, city:"xyz", dis: "this is the dis", salary: 4000},
    {name:"abc", age:20, city:"xyz", dis: "this is the dis", salary: 4000},
    {name:"abc", age:20, city:"xyz", dis: "this is the dis", salary: 4000}
]
}
