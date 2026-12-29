import { DayPickerComponentModule } from '@serhatkaya/daypicker-angular';
import { Component } from '@angular/core';

@Component({
  standalone: true,
  imports: [DayPickerComponentModule],
  selector: 'app-root',
  templateUrl: './app.component.html',
})
export class AppComponent {
  language = 'en';
  day = 1;
  now = new Date();
  get date() {
    const date = new Date(this.now.getFullYear(), this.now.getMonth(), this.day);
    return date.toLocaleDateString(this.language, { dateStyle: 'long' });
  }
}
