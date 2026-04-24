import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface UserInputData {
  name: string;
  email: string;
  phone: string;
}

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-form.html'
})
export class UserFormComponent {
  @Output() formSubmitted = new EventEmitter<UserInputData>();

  formData: UserInputData = {
    name: '',
    email: '',
    phone: ''
  };

  submitForm(): void {
    this.formSubmitted.emit({ ...this.formData });
    this.formData = { name: '', email: '', phone: '' };
  }
}
