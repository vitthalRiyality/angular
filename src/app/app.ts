import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './header/header';
import { FooterComponent } from './footer/footer';
import { UserFormComponent, UserInputData } from './user-form/user-form';
import { UserDisplayComponent } from './user-display/user-display';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, FooterComponent, CommonModule, UserFormComponent, UserDisplayComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  submittedData: UserInputData | null = null;

  onFormSubmit(data: UserInputData): void {
    this.submittedData = data;
  }
}
