import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  // Text shown in the display field; starts as "Hello World"
  displayText = 'Hello World';

  // Called when the user clicks the Display Message button
  displayMessage(message: string): void {
    this.displayText = message;
  }
}
