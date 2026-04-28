import { Component} from '@angular/core';
import { Child } from '../child/child';

interface User{
  name:string;
  city:string;
}

@Component({
  selector: 'app-parent',
  imports: [Child],
  templateUrl: './parent.html',
  styleUrl: './parent.css',
})
export class Parent {

  msg: string="msg passed from parent to child";

  msg2: string[]=["abc", "xyz","klm"];

  msg3:User=
    {
      name:"mridul",
      city:"ludhiana"

    }



    childData:string = "";

    getData(val:string){
      this.childData=val;

    }



    // Template ref

    inputHandle(val: string){
      console.log(val);
      
    }


    playAudio(audio:HTMLAudioElement){
      if(audio.paused){
        audio.play();
      } else{
        audio.pause();
      }
    }


  dataService = inject(DatashareService);
  userObj = this.dataService.user;

}
