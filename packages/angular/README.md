# DayPicker for Angular 16+

![DayPicker swipe and date selection](https://raw.githubusercontent.com/serhatkaya/daypicker/main/image/readme/daypicker.gif)

```sh
npm install @serhatkaya/daypicker-angular
```

Add DayPickerComponentModule to the imports of your standalone component or NgModule. This example uses a standalone component.

```ts
import { DayPickerComponentModule } from '@serhatkaya/daypicker-angular';
import { Component } from '@angular/core';

@Component({
  standalone: true,
  imports: [DayPickerComponentModule],
  selector: 'app-root',
  template: '<sk-daypicker (selected)="day = $event.detail.day"></sk-daypicker><output>{{ day }}</output>',
})
export class AppComponent {
  day = 0;
}
```

The default view shows the current month. Import DPMode and the DPDay, DPOptions and DPCustomDate types from the same package. See the [full API](https://github.com/serhatkaya/daypicker#properties).
