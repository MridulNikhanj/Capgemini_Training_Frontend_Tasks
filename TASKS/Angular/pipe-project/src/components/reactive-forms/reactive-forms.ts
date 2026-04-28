import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { FormGroup, FormControl, FormArray, Validators } from '@angular/forms';
import { UserNameValidator } from '../../app/customValidator';

@Component({
  selector: 'app-reactive-forms',
  imports: [ReactiveFormsModule],
  templateUrl: './reactive-forms.html',
  styleUrl: './reactive-forms.css',
})
export class ReactiveForms {
    // Step 1: Create FormGroup
  form = new FormGroup({
    name: new FormControl('', [Validators.required, UserNameValidator]),

    // radio button
    gender: new FormControl('', Validators.required),

    // dropdown
    country: new FormControl('', Validators.required),

    // checkbox (FormArray)
    skills: new FormArray([])
  });

  // Step 2: Getter for skills
  get skills(): FormArray {
    return this.form.get('skills') as FormArray;
  }

  // Step 3: Handle checkbox change
  handleChange(event: Event) {

    const input = event.target as HTMLInputElement;

    if (input.checked) {
      this.skills.push(new FormControl(input.value));
    } else {
      const index = this.skills.controls.findIndex(
        (control) => control.value === input.value
      );
      this.skills.removeAt(index);
    }
  }

  // Step 4: Submit
  onSubmit() {
    console.log(this.form.value);
  }
}
