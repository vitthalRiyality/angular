import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserInputData } from '../user-form/user-form';

@Component({
  selector: 'app-user-display',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-display.html'
})
export class UserDisplayComponent {
  @Input() userData: UserInputData | null = null;
}
