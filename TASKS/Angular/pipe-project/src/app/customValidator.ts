import { AbstractControl } from "@angular/forms";

export function UserNameValidator(controls:AbstractControl){
    if(controls.value.toLowerCase()==="username"){
        return {username : true};
    }
    return null;
}