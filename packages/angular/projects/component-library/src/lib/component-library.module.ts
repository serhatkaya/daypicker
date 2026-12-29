import { NgModule } from '@angular/core';
import { defineCustomElement } from '@serhatkaya/daypicker-core/sk-daypicker';
import { DIRECTIVES } from './stencil-generated';

@NgModule({
  declarations: [...DIRECTIVES],
  exports: [...DIRECTIVES],
})
export class DayPickerComponentModule {
  constructor() {
    defineCustomElement();
  }
}
